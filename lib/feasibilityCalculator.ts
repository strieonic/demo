export interface FeasibilityInput {
  plotArea: number
  fsi: number
  maxHeight: number
  soilType: string
  buildingType: string
}

export interface FeasibilityOutput {
  maxBuildArea: number
  maxFloors: number
  parkingRequired: number
  groundCoverage: number
  openSpace: number
  fsiUtilization: number
}

export function calculateFeasibility(input: FeasibilityInput): FeasibilityOutput {
  const { plotArea, fsi, maxHeight, soilType } = input

  // Core calculations based on engineering principles
  const maxBuildArea = plotArea * fsi
  const maxFloors = Math.floor(maxHeight / 3.5) // Average 3.5m per floor
  const parkingRequired = Math.ceil(maxBuildArea / 100) // 1 parking space per 100 sqm

  // Ground coverage: typically 40-60% of plot for residential
  const groundCoverage = plotArea * 0.5

  // Open space: remaining area
  const openSpace = plotArea - groundCoverage

  // FSI utilization percentage
  const fsiUtilization = (maxBuildArea / (plotArea * 4)) * 100

  return {
    maxBuildArea: Math.round(maxBuildArea),
    maxFloors,
    parkingRequired,
    groundCoverage: Math.round(groundCoverage),
    openSpace: Math.round(openSpace),
    fsiUtilization: Math.round(fsiUtilization),
  }
}

export interface SoilAnalysisOutput {
  foundationType: string
  bearingCapacity: number // in kPa
  settlementRisk: string
  stabilizationRequired: boolean
  drillingDepth: number // in meters
}

export function analyzeSoil(soilType: string): SoilAnalysisOutput {
  const soilMap: Record<string, SoilAnalysisOutput> = {
    clay: {
      foundationType: 'Raft foundation with soil stabilization',
      bearingCapacity: 150,
      settlementRisk: 'High',
      stabilizationRequired: true,
      drillingDepth: 15,
    },
    sandy: {
      foundationType: 'Pile foundation recommended',
      bearingCapacity: 200,
      settlementRisk: 'Medium',
      stabilizationRequired: false,
      drillingDepth: 20,
    },
    rocky: {
      foundationType: 'Shallow foundation on rock',
      bearingCapacity: 400,
      settlementRisk: 'Low',
      stabilizationRequired: false,
      drillingDepth: 5,
    },
    loam: {
      foundationType: 'Strip foundation with reinforcement',
      bearingCapacity: 250,
      settlementRisk: 'Low-Medium',
      stabilizationRequired: false,
      drillingDepth: 10,
    },
  }

  return soilMap[soilType.toLowerCase()] || soilMap.loam
}

export interface VastuAnalysisInput {
  plotShape: string
  plotDirection: string
  roadDirection: string
  entranceDirection: string
  slope: string
}

export interface VastuAnalysisOutput {
  score: number
  entrance: string
  kitchen: string
  water: string
  masterBedroom: string
  recommendations: string[]
}

export function analyzeVastu(input: VastuAnalysisInput): VastuAnalysisOutput {
  let score = 100
  const recommendations: string[] = []

  // Shape analysis
  if (input.plotShape === 'square' || input.plotShape === 'rectangular') {
    score += 10
  } else {
    score -= 10
    recommendations.push('Irregular plot shape may reduce Vastu compliance')
  }

  // Direction analysis
  if (input.plotDirection === 'north' || input.plotDirection === 'east') {
    score += 10
  } else if (input.plotDirection === 'south' || input.plotDirection === 'west') {
    score -= 5
  }

  // Road direction preference
  if (input.roadDirection === 'north' || input.roadDirection === 'east') {
    score += 5
  }

  // Entrance direction
  let entrance = 'North or East preferred for main entrance'
  if (input.entranceDirection === 'north' || input.entranceDirection === 'east') {
    score += 10
  } else if (input.entranceDirection === 'south' || input.entranceDirection === 'west') {
    score -= 5
    recommendations.push('South/West entrance may need corrective measures')
  }

  // Slope analysis
  if (input.slope === 'north-east') {
    score += 15
    recommendations.push('Excellent slope direction for prosperity and growth')
  } else if (input.slope === 'south-west') {
    score -= 10
  }

  // Kitchen placement
  const kitchen =
    input.plotDirection === 'south-east'
      ? 'South-East corner (fire element)'
      : 'South-East is ideal, South is acceptable'

  // Water features
  const water =
    input.plotDirection === 'north' || input.plotDirection === 'north-east'
      ? 'North or North-East corner recommended'
      : 'Avoid South-West for water features'

  // Master bedroom
  const masterBedroom =
    input.plotDirection === 'south-west'
      ? 'South-West for stability and grounding'
      : 'South-West or South recommended'

  return {
    score: Math.max(0, Math.min(100, score)),
    entrance,
    kitchen,
    water,
    masterBedroom,
    recommendations,
  }
}
