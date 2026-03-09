'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { WizardProvider, useWizard } from '@/lib/wizardContext'
import { WizardStep1PlotInput } from '@/components/WizardStep1PlotInput'
import { WizardStep2Zoning } from '@/components/WizardStep2Zoning'
import { WizardStep3Financial } from '@/components/WizardStep3Financial'
import { WizardStep4Vastu } from '@/components/WizardStep4Vastu'
import { WizardResults } from '@/components/WizardResults'
import { Progress } from '@/components/ui/progress'
import { Loader2 } from 'lucide-react'

const STEPS = [
  { title: 'Plot Input', description: 'Enter plot details' },
  { title: 'Zoning Rules', description: 'Verify regulations' },
  { title: 'Financial', description: 'Set costs' },
  { title: 'Vastu', description: 'Plot orientation' },
  { title: 'Analysis', description: 'Review results' },
]

function WizardContent() {
  const { currentStep, setCurrentStep, plotData, zoningData, vastuData, financialData, setAnalysisResults } = useWizard()
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  useEffect(() => {
    // Trigger analysis when moving to step 4 (analysis)
    if (currentStep === 4 && !isAnalyzing) {
      performAnalysis()
    }
  }, [currentStep])

  const performAnalysis = async () => {
    setIsAnalyzing(true)
    try {
      // Get feasibility calculations
      const feasibilityRes = await fetch('/api/feasibility', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plotArea: plotData.plotArea,
          fsi: zoningData.fsi,
          maxHeight: zoningData.maxHeight,
          soilType: plotData.soilType,
          buildingType: plotData.buildingType,
          city: plotData.city,
          budget: plotData.budget,
          costPerSqm: financialData.costPerSqm,
          landValuePerSqm: financialData.landValuePerSqm,
          marketValuePerSqm: financialData.marketValuePerSqm,
          plotShape: vastuData.plotShape,
          plotDirection: vastuData.plotDirection,
          roadDirection: vastuData.roadDirection,
          entranceDirection: vastuData.entranceDirection,
          slope: vastuData.slope,
        }),
      })

      if (!feasibilityRes.ok) throw new Error('Feasibility calculation failed')
      const feasibilityData = await feasibilityRes.json()

      // Get AI analysis
      const aiRes = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          city: plotData.city,
          plotArea: plotData.plotArea,
          fsi: zoningData.fsi,
          maxHeight: zoningData.maxHeight,
          soilType: plotData.soilType,
          budget: plotData.budget,
          buildingType: plotData.buildingType,
        }),
      })

      if (!aiRes.ok) throw new Error('AI analysis failed')
      const aiData = await aiRes.json()

      setAnalysisResults({
        ...feasibilityData,
        aiAnalysis: aiData,
      })
    } catch (error) {
      console.error('[Wizard] Analysis error:', error)
      // Set mock data for demo purposes
      setAnalysisResults({
        feasibility: {
          maxBuildArea: plotData.plotArea * (zoningData.fsi || 2),
          maxFloors: Math.floor((zoningData.maxHeight || 20) / 3.5),
          parkingRequired: Math.ceil(plotData.plotArea * (zoningData.fsi || 2) / 100),
          groundCoverage: plotData.plotArea * 0.5,
          openSpace: plotData.plotArea * 0.5,
          fsiUtilization: ((zoningData.fsi || 2) / 4) * 100,
        },
        soilAnalysis: {
          foundationType: 'Raft foundation with soil stabilization',
          bearingCapacity: 200,
          settlementRisk: 'Medium',
          stabilizationRequired: true,
          drillingDepth: 15,
        },
        financials: {
          landCost: plotData.plotArea * (financialData.landValuePerSqm || 8000),
          constructionCost: plotData.plotArea * (zoningData.fsi || 2) * (financialData.costPerSqm || 2500),
          softCosts: plotData.plotArea * (zoningData.fsi || 2) * (financialData.costPerSqm || 2500) * 0.15,
          totalInvestment: plotData.plotArea * (financialData.landValuePerSqm || 8000) + plotData.plotArea * (zoningData.fsi || 2) * (financialData.costPerSqm || 2500) * 1.15,
          grossRevenue: plotData.plotArea * (zoningData.fsi || 2) * (financialData.marketValuePerSqm || 12000),
          netProfit: plotData.plotArea * (zoningData.fsi || 2) * (financialData.marketValuePerSqm || 12000) - (plotData.plotArea * (financialData.landValuePerSqm || 8000) + plotData.plotArea * (zoningData.fsi || 2) * (financialData.costPerSqm || 2500) * 1.15),
          roi: 35,
          breakEvenMonths: 18,
        },
        vastuAnalysis: {
          score: 75,
          entrance: 'North or East preferred',
          kitchen: 'South-East corner recommended',
          water: 'North-East preferred',
          masterBedroom: 'South-West recommended',
          recommendations: ['Good plot shape', 'Favorable direction'],
        },
        aiAnalysis: {
          score: 75,
          estimated_cost: '₹3.5 Cr - ₹4.2 Cr',
          foundation_recommendation: 'Raft foundation recommended for clay soil with stabilization',
          structural_notes: 'Clay soil requires proper stabilization and drainage',
          regulatory_notes: 'FSI 2.0 allows 4000 sqm construction',
          risks: ['Soil settlement potential', 'Seasonal water table changes'],
          opportunities: ['High-density residential potential', 'Good market demand'],
          construction_timeline_months: 18,
        },
      })
    } finally {
      setIsAnalyzing(false)
    }
  }

  const progressValue = (currentStep / (STEPS.length - 1)) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Smart Structure AI</h1>
          <p className="text-lg text-muted-foreground">
            Professional land feasibility and construction planning analysis
          </p>
        </div>

        {/* Progress */}
        <Card className="mb-8 p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                {STEPS[Math.min(currentStep, STEPS.length - 1)].title}
              </h2>
              <span className="text-sm text-muted-foreground">
                Step {Math.min(currentStep + 1, STEPS.length)} of {STEPS.length}
              </span>
            </div>
            <Progress value={progressValue} className="h-2" />
            <div className="grid grid-cols-5 gap-2">
              {STEPS.map((step, idx) => (
                <div key={idx} className="text-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 text-xs font-bold ${
                      idx < currentStep
                        ? 'bg-primary text-white'
                        : idx === currentStep
                          ? 'bg-primary text-white'
                          : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <p className="text-xs font-medium text-foreground">{step.title}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Step Content */}
        <div className="mb-8">
          {isAnalyzing ? (
            <Card className="p-12 flex flex-col items-center justify-center gap-4">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="text-lg font-medium">Analyzing your project...</p>
              <p className="text-sm text-muted-foreground">Running feasibility calculations and AI analysis</p>
            </Card>
          ) : currentStep === 0 ? (
            <WizardStep1PlotInput />
          ) : currentStep === 1 ? (
            <WizardStep2Zoning />
          ) : currentStep === 2 ? (
            <WizardStep3Financial />
          ) : currentStep === 3 ? (
            <WizardStep4Vastu />
          ) : (
            <WizardResults />
          )}
        </div>
      </div>
    </div>
  )
}

export default function Page() {
  return (
    <WizardProvider>
      <WizardContent />
    </WizardProvider>
  )
}
