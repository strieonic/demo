export interface CityZoningRules {
  city: string
  fsi: number
  maxHeight: number
  setback: number
  roadWidth: number
  landUse: string
  parkingRatio: number
}

// Indian city zoning regulations database
const CITY_ZONING_DB: Record<string, CityZoningRules> = {
  pune: {
    city: 'Pune',
    fsi: 2.0,
    maxHeight: 24,
    setback: 3,
    roadWidth: 12,
    landUse: 'Residential',
    parkingRatio: 1,
  },
  mumbai: {
    city: 'Mumbai',
    fsi: 2.5,
    maxHeight: 30,
    setback: 4,
    roadWidth: 15,
    landUse: 'Commercial-Residential',
    parkingRatio: 1.2,
  },
  bangalore: {
    city: 'Bangalore',
    fsi: 2.0,
    maxHeight: 20,
    setback: 3,
    roadWidth: 12,
    landUse: 'Mixed-use',
    parkingRatio: 1.0,
  },
  delhi: {
    city: 'Delhi',
    fsi: 3.0,
    maxHeight: 24,
    setback: 5,
    roadWidth: 18,
    landUse: 'Residential',
    parkingRatio: 1.5,
  },
  hyderabad: {
    city: 'Hyderabad',
    fsi: 2.2,
    maxHeight: 22,
    setback: 3,
    roadWidth: 12,
    landUse: 'Residential',
    parkingRatio: 1.0,
  },
  kolkata: {
    city: 'Kolkata',
    fsi: 2.5,
    maxHeight: 28,
    setback: 4,
    roadWidth: 14,
    landUse: 'Commercial',
    parkingRatio: 1.2,
  },
  chennai: {
    city: 'Chennai',
    fsi: 2.0,
    maxHeight: 20,
    setback: 3,
    roadWidth: 12,
    landUse: 'Residential',
    parkingRatio: 1.0,
  },
  jaipur: {
    city: 'Jaipur',
    fsi: 1.8,
    maxHeight: 18,
    setback: 3,
    roadWidth: 12,
    landUse: 'Planned',
    parkingRatio: 0.8,
  },
  ahmedabad: {
    city: 'Ahmedabad',
    fsi: 2.0,
    maxHeight: 20,
    setback: 3,
    roadWidth: 12,
    landUse: 'Mixed-use',
    parkingRatio: 1.0,
  },
  lucknow: {
    city: 'Lucknow',
    fsi: 1.5,
    maxHeight: 15,
    setback: 3,
    roadWidth: 12,
    landUse: 'Residential',
    parkingRatio: 0.8,
  },
}

export function getZoningRules(city: string): CityZoningRules {
  const lowerCity = city.toLowerCase().trim()
  return (
    CITY_ZONING_DB[lowerCity] || {
      city: city,
      fsi: 2.0,
      maxHeight: 20,
      setback: 3,
      roadWidth: 12,
      landUse: 'Residential',
      parkingRatio: 1.0,
    }
  )
}

export function getAllCities(): string[] {
  return Object.keys(CITY_ZONING_DB).map(
    (key) => CITY_ZONING_DB[key].city
  )
}

export interface FinancialInput {
  plotArea: number
  buildArea: number
  costPerSqm: number
  landValuePerSqm: number
  marketValuePerSqm: number
  softCosts: number // percentage
}

export interface FinancialOutput {
  landCost: number
  constructionCost: number
  softCosts: number
  totalInvestment: number
  grossRevenue: number
  netProfit: number
  roi: number
  breakEvenMonths: number
}

export function calculateFinancials(input: FinancialInput): FinancialOutput {
  const {
    plotArea,
    buildArea,
    costPerSqm,
    landValuePerSqm,
    marketValuePerSqm,
    softCosts,
  } = input

  const landCost = plotArea * landValuePerSqm
  const constructionCost = buildArea * costPerSqm
  const softCostsAmount = (constructionCost * softCosts) / 100
  const totalInvestment = landCost + constructionCost + softCostsAmount

  const grossRevenue = buildArea * marketValuePerSqm
  const netProfit = grossRevenue - totalInvestment
  const roi = (netProfit / totalInvestment) * 100

  // Simplified break-even calculation (assuming linear sales)
  const monthlyReturn = grossRevenue / 18 // 18 month sales period
  const breakEvenMonths = Math.ceil(totalInvestment / monthlyReturn)

  return {
    landCost: Math.round(landCost),
    constructionCost: Math.round(constructionCost),
    softCosts: Math.round(softCostsAmount),
    totalInvestment: Math.round(totalInvestment),
    grossRevenue: Math.round(grossRevenue),
    netProfit: Math.round(netProfit),
    roi: Math.round(roi * 100) / 100,
    breakEvenMonths,
  }
}
