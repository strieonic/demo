'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useWizard } from '@/lib/wizardContext'
import { AlertCircle, CheckCircle2, TrendingUp, Home, Compass, Download } from 'lucide-react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export function WizardResults() {
  const { plotData, financialData, vastuData, analysisResults, setCurrentStep, resetWizard } = useWizard()
  const [isLoadingPDF, setIsLoadingPDF] = useState(false)

  const feasibility = analysisResults?.feasibility
  const soilAnalysis = analysisResults?.soilAnalysis
  const financials = analysisResults?.financials
  const vastuAnalysis = analysisResults?.vastuAnalysis
  const aiAnalysis = analysisResults?.aiAnalysis

  const generatePDF = async () => {
    setIsLoadingPDF(true)
    try {
      const reportElement = document.getElementById('feasibility-report')
      if (!reportElement) return

      const canvas = await html2canvas(reportElement, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
      })

      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()
      const imgWidth = pageWidth - 20
      const imgHeight = (canvas.height * imgWidth) / canvas.width

      let heightLeft = imgHeight
      let position = 10

      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight)
      heightLeft -= pageHeight - 30

      while (heightLeft > 0) {
        position = heightLeft - imgHeight
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight)
        heightLeft -= pageHeight - 30
      }

      pdf.save(`feasibility-report-${plotData.city}-${new Date().toISOString().split('T')[0]}.pdf`)
    } catch (error) {
      console.error('Error generating PDF:', error)
    } finally {
      setIsLoadingPDF(false)
    }
  }

  if (!analysisResults) {
    return (
      <Card className="w-full max-w-4xl mx-auto p-8 text-center">
        <p className="text-muted-foreground">Loading analysis results...</p>
      </Card>
    )
  }

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      <div id="feasibility-report" className="space-y-6">
        {/* Header */}
        <Card className="p-8 bg-gradient-to-r from-slate-900 to-slate-800 text-white border-0">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold">Feasibility Analysis Report</h1>
            <p className="text-slate-300 text-lg">{plotData.city} • {plotData.plotArea} sqm</p>
            <p className="text-slate-400 text-sm">
              Generated on {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </Card>

        <Tabs defaultValue="feasibility" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="feasibility">Feasibility</TabsTrigger>
            <TabsTrigger value="engineering">Engineering</TabsTrigger>
            <TabsTrigger value="financial">Financial</TabsTrigger>
            <TabsTrigger value="vastu">Vastu</TabsTrigger>
            <TabsTrigger value="ai">AI Analysis</TabsTrigger>
          </TabsList>

          {/* Feasibility Tab */}
          <TabsContent value="feasibility" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">Max Buildable Area</h3>
                  <Home className="w-5 h-5 text-primary" />
                </div>
                <p className="text-3xl font-bold text-primary mb-1">{feasibility?.maxBuildArea?.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">sqm ({((feasibility?.maxBuildArea / plotData.plotArea) * 100).toFixed(0)}% of plot)</p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">Maximum Floors</h3>
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <p className="text-3xl font-bold text-primary mb-1">{feasibility?.maxFloors}</p>
                <p className="text-sm text-muted-foreground">at {plotData.city} height limit</p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">Ground Coverage</h3>
                  <Compass className="w-5 h-5 text-primary" />
                </div>
                <p className="text-3xl font-bold text-primary mb-1">{feasibility?.groundCoverage?.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">sqm ({((feasibility?.groundCoverage / plotData.plotArea) * 100).toFixed(0)}% of plot)</p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">Parking Required</h3>
                  <Home className="w-5 h-5 text-primary" />
                </div>
                <p className="text-3xl font-bold text-primary mb-1">{feasibility?.parkingRequired}</p>
                <p className="text-sm text-muted-foreground">parking spaces</p>
              </Card>
            </div>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Buildable Envelope Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between pb-2 border-b">
                  <span className="text-muted-foreground">Total Built-up Area</span>
                  <span className="font-semibold">{feasibility?.maxBuildArea?.toLocaleString()} sqm</span>
                </div>
                <div className="flex justify-between pb-2 border-b">
                  <span className="text-muted-foreground">Ground Coverage</span>
                  <span className="font-semibold">{feasibility?.groundCoverage?.toLocaleString()} sqm</span>
                </div>
                <div className="flex justify-between pb-2 border-b">
                  <span className="text-muted-foreground">Open Space</span>
                  <span className="font-semibold">{feasibility?.openSpace?.toLocaleString()} sqm</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">FSI Utilization</span>
                  <span className="font-semibold">{feasibility?.fsiUtilization?.toFixed(1)}%</span>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Engineering Tab */}
          <TabsContent value="engineering" className="space-y-4">
            <Card className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-blue-600" />
                Soil Analysis
              </h3>
              <div className="space-y-3">
                <div className="pb-3 border-b">
                  <p className="text-sm text-muted-foreground">Foundation Type</p>
                  <p className="font-semibold">{soilAnalysis?.foundationType}</p>
                </div>
                <div className="pb-3 border-b">
                  <p className="text-sm text-muted-foreground">Bearing Capacity</p>
                  <p className="font-semibold">{soilAnalysis?.bearingCapacity} kPa</p>
                </div>
                <div className="pb-3 border-b">
                  <p className="text-sm text-muted-foreground">Settlement Risk</p>
                  <p className="font-semibold">{soilAnalysis?.settlementRisk}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Stabilization Required</p>
                  <p className="font-semibold">{soilAnalysis?.stabilizationRequired ? 'Yes' : 'No'}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Structural Recommendations</h3>
              <div className="bg-blue-50 border border-blue-200 rounded p-4">
                <p className="text-sm text-blue-900 leading-relaxed">
                  {soilAnalysis?.foundationType} is recommended for the soil type in this area. 
                  Ensure adequate site investigation and soil testing before foundation design.
                  Drilling depth recommended: {soilAnalysis?.drillingDepth}m
                </p>
              </div>
            </Card>
          </TabsContent>

          {/* Financial Tab */}
          <TabsContent value="financial" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="p-6">
                <p className="text-sm text-muted-foreground mb-1">Total Investment</p>
                <p className="text-2xl font-bold text-primary">₹{(financials?.totalInvestment / 10000000).toFixed(2)} Cr</p>
              </Card>
              <Card className="p-6">
                <p className="text-sm text-muted-foreground mb-1">Gross Revenue</p>
                <p className="text-2xl font-bold text-green-600">₹{(financials?.grossRevenue / 10000000).toFixed(2)} Cr</p>
              </Card>
            </div>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Investment Breakdown</h3>
              <div className="space-y-3">
                <div className="flex justify-between pb-2 border-b">
                  <span className="text-muted-foreground">Land Cost</span>
                  <span className="font-semibold">₹{(financials?.landCost / 10000000).toFixed(2)} Cr</span>
                </div>
                <div className="flex justify-between pb-2 border-b">
                  <span className="text-muted-foreground">Construction Cost</span>
                  <span className="font-semibold">₹{(financials?.constructionCost / 10000000).toFixed(2)} Cr</span>
                </div>
                <div className="flex justify-between pb-2 border-b">
                  <span className="text-muted-foreground">Soft Costs (15%)</span>
                  <span className="font-semibold">₹{(financials?.softCosts / 10000000).toFixed(2)} Cr</span>
                </div>
                <div className="flex justify-between font-bold text-lg">
                  <span>Total Investment</span>
                  <span className="text-primary">₹{(financials?.totalInvestment / 10000000).toFixed(2)} Cr</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Return Analysis</h3>
              <div className="space-y-3">
                <div className="flex justify-between pb-2 border-b">
                  <span className="text-muted-foreground">Gross Revenue</span>
                  <span className="font-semibold text-green-600">₹{(financials?.grossRevenue / 10000000).toFixed(2)} Cr</span>
                </div>
                <div className="flex justify-between pb-2 border-b">
                  <span className="text-muted-foreground">Net Profit</span>
                  <span className="font-semibold text-green-600">₹{(financials?.netProfit / 10000000).toFixed(2)} Cr</span>
                </div>
                <div className="flex justify-between font-bold text-lg">
                  <span>ROI</span>
                  <span className="text-green-600">{financials?.roi?.toFixed(1)}%</span>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Vastu Tab */}
          <TabsContent value="vastu" className="space-y-4">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-lg">Vastu Score</h3>
                <div className="text-right">
                  <p className="text-4xl font-bold text-primary">{vastuAnalysis?.score}</p>
                  <p className="text-sm text-muted-foreground">/100</p>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-primary h-3 rounded-full transition-all"
                  style={{ width: `${vastuAnalysis?.score}%` }}
                ></div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Recommendations</h3>
              <div className="space-y-3">
                <div className="pb-3 border-b">
                  <p className="text-sm text-muted-foreground">Main Entrance</p>
                  <p className="font-semibold">{vastuAnalysis?.entrance}</p>
                </div>
                <div className="pb-3 border-b">
                  <p className="text-sm text-muted-foreground">Kitchen Placement</p>
                  <p className="font-semibold">{vastuAnalysis?.kitchen}</p>
                </div>
                <div className="pb-3 border-b">
                  <p className="text-sm text-muted-foreground">Water Features</p>
                  <p className="font-semibold">{vastuAnalysis?.water}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Master Bedroom</p>
                  <p className="font-semibold">{vastuAnalysis?.masterBedroom}</p>
                </div>
              </div>
            </Card>

            {vastuAnalysis?.recommendations?.length > 0 && (
              <Card className="p-6">
                <h3 className="font-semibold mb-3">Special Recommendations</h3>
                <ul className="space-y-2">
                  {vastuAnalysis.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
          </TabsContent>

          {/* AI Analysis Tab */}
          <TabsContent value="ai" className="space-y-4">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-lg">AI Feasibility Score</h3>
                <div className="text-right">
                  <p className="text-4xl font-bold text-primary">{aiAnalysis?.score}</p>
                  <p className="text-sm text-muted-foreground">/100</p>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-primary h-3 rounded-full transition-all"
                  style={{ width: `${aiAnalysis?.score}%` }}
                ></div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Estimated Costs</h3>
              <p className="text-2xl font-bold text-primary mb-2">{aiAnalysis?.estimated_cost}</p>
              <p className="text-sm text-muted-foreground">AI-predicted construction cost range</p>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Foundation Recommendation</h3>
              <p className="text-foreground leading-relaxed">{aiAnalysis?.foundation_recommendation}</p>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Structural Analysis</h3>
              <p className="text-foreground leading-relaxed">{aiAnalysis?.structural_notes}</p>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Regulatory Compliance</h3>
              <p className="text-foreground leading-relaxed">{aiAnalysis?.regulatory_notes}</p>
            </Card>

            {aiAnalysis?.risks?.length > 0 && (
              <Card className="p-6">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                  Identified Risks
                </h3>
                <ul className="space-y-2">
                  {aiAnalysis.risks.map((risk, idx) => (
                    <li key={idx} className="flex gap-2 text-sm">
                      <span className="text-orange-600 font-bold">•</span>
                      <span>{risk}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {aiAnalysis?.opportunities?.length > 0 && (
              <Card className="p-6">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  Opportunities
                </h3>
                <ul className="space-y-2">
                  {aiAnalysis.opportunities.map((opp, idx) => (
                    <li key={idx} className="flex gap-2 text-sm">
                      <span className="text-green-600 font-bold">•</span>
                      <span>{opp}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            <Card className="p-6">
              <h3 className="font-semibold mb-3">Construction Timeline</h3>
              <p className="text-2xl font-bold text-primary">{aiAnalysis?.construction_timeline_months} months</p>
              <p className="text-sm text-muted-foreground">Estimated project duration</p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-6">
        <Button
          onClick={generatePDF}
          disabled={isLoadingPDF}
          className="flex-1 bg-primary hover:bg-primary/90"
          size="lg"
        >
          <Download className="w-4 h-4 mr-2" />
          {isLoadingPDF ? 'Generating PDF...' : 'Download Report'}
        </Button>
        <Button
          onClick={() => setCurrentStep(0)}
          variant="outline"
          className="flex-1"
          size="lg"
        >
          New Analysis
        </Button>
      </div>
    </div>
  )
}
