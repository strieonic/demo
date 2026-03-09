'use client'

import React, { createContext, useContext, useState } from 'react'

export interface PlotData {
  city: string
  plotArea: number
  soilType: string
  buildingType: string
  budget: number
  locationDetails: string
}

export interface ZoningData {
  fsi: number
  maxHeight: number
  setback: number
  roadWidth: number
  landUse: string
  parkingRatio: number
}

export interface VastuData {
  plotShape: string
  plotDirection: string
  roadDirection: string
  entranceDirection: string
  slope: string
}

export interface FinancialData {
  costPerSqm: number
  landValuePerSqm: number
  marketValuePerSqm: number
}

export interface WizardContextType {
  currentStep: number
  plotData: Partial<PlotData>
  zoningData: Partial<ZoningData>
  vastuData: Partial<VastuData>
  financialData: Partial<FinancialData>
  analysisResults: any
  setCurrentStep: (step: number) => void
  updatePlotData: (data: Partial<PlotData>) => void
  updateZoningData: (data: Partial<ZoningData>) => void
  updateVastuData: (data: Partial<VastuData>) => void
  updateFinancialData: (data: Partial<FinancialData>) => void
  setAnalysisResults: (results: any) => void
  resetWizard: () => void
}

const WizardContext = createContext<WizardContextType | undefined>(undefined)

export function WizardProvider({ children }: { children: React.ReactNode }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [plotData, setPlotData] = useState<Partial<PlotData>>({})
  const [zoningData, setZoningData] = useState<Partial<ZoningData>>({})
  const [vastuData, setVastuData] = useState<Partial<VastuData>>({})
  const [financialData, setFinancialData] = useState<Partial<FinancialData>>({})
  const [analysisResults, setAnalysisResults] = useState<any>(null)

  const updatePlotData = (data: Partial<PlotData>) => {
    setPlotData((prev) => ({ ...prev, ...data }))
  }

  const updateZoningData = (data: Partial<ZoningData>) => {
    setZoningData((prev) => ({ ...prev, ...data }))
  }

  const updateVastuData = (data: Partial<VastuData>) => {
    setVastuData((prev) => ({ ...prev, ...data }))
  }

  const updateFinancialData = (data: Partial<FinancialData>) => {
    setFinancialData((prev) => ({ ...prev, ...data }))
  }

  const resetWizard = () => {
    setCurrentStep(0)
    setPlotData({})
    setZoningData({})
    setVastuData({})
    setFinancialData({})
    setAnalysisResults(null)
  }

  return (
    <WizardContext.Provider
      value={{
        currentStep,
        plotData,
        zoningData,
        vastuData,
        financialData,
        analysisResults,
        setCurrentStep,
        updatePlotData,
        updateZoningData,
        updateVastuData,
        updateFinancialData,
        setAnalysisResults,
        resetWizard,
      }}
    >
      {children}
    </WizardContext.Provider>
  )
}

export function useWizard() {
  const context = useContext(WizardContext)
  if (!context) {
    throw new Error('useWizard must be used within WizardProvider')
  }
  return context
}
