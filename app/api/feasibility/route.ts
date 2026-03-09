import { NextRequest, NextResponse } from 'next/server'
import { calculateFeasibility, analyzeSoil, analyzeVastu } from '@/lib/feasibilityCalculator'
import { getZoningRules, calculateFinancials } from '@/lib/zoningService'

interface FeasibilityRequest {
  plotArea: number
  fsi: number
  maxHeight: number
  soilType: string
  buildingType: string
  city: string
  budget: number
  costPerSqm: number
  landValuePerSqm: number
  marketValuePerSqm: number
  plotShape: string
  plotDirection: string
  roadDirection: string
  entranceDirection: string
  slope: string
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as FeasibilityRequest

    // Calculate basic feasibility
    const feasibility = calculateFeasibility({
      plotArea: body.plotArea,
      fsi: body.fsi,
      maxHeight: body.maxHeight,
      soilType: body.soilType,
      buildingType: body.buildingType,
    })

    // Analyze soil
    const soilAnalysis = analyzeSoil(body.soilType)

    // Calculate financials
    const financials = calculateFinancials({
      plotArea: body.plotArea,
      buildArea: feasibility.maxBuildArea,
      costPerSqm: body.costPerSqm,
      landValuePerSqm: body.landValuePerSqm,
      marketValuePerSqm: body.marketValuePerSqm,
      softCosts: 15,
    })

    // Analyze Vastu
    const vastuAnalysis = analyzeVastu({
      plotShape: body.plotShape,
      plotDirection: body.plotDirection,
      roadDirection: body.roadDirection,
      entranceDirection: body.entranceDirection,
      slope: body.slope,
    })

    // Get zoning rules
    const zoningRules = getZoningRules(body.city)

    return NextResponse.json({
      feasibility,
      soilAnalysis,
      financials,
      vastuAnalysis,
      zoningRules,
    })
  } catch (error) {
    console.error('[API] Feasibility calculation error:', error)
    return NextResponse.json(
      { error: 'Failed to calculate feasibility' },
      { status: 500 }
    )
  }
}
