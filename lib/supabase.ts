import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface User {
  id: string
  email: string
  created_at: string
}

export interface Plot {
  id: string
  user_id: string
  city: string
  plot_area: number
  soil_type: string
  building_type: string
  budget: number
  location_details: string
  created_at: string
}

export interface ZoningRules {
  id: string
  city: string
  fsi: number
  max_height: number
  setback: number
  road_width: number
  land_use: string
  parking_ratio: number
  created_at: string
}

export interface FeasibilityResults {
  id: string
  plot_id: string
  max_build_area: number
  max_floors: number
  parking_required: number
  ground_coverage: number
  open_space: number
  fsi_utilization: number
  ai_score: number
  estimated_cost: string
  foundation_recommendation: string
  structural_notes: string
  regulatory_notes: string
  risks: string[]
  vastu_score: number
  vastu_recommendation: string
  financial_data: {
    construction_cost: number
    estimated_revenue: number
    profit: number
    roi: number
  }
  created_at: string
}

export interface WizardState {
  plot: Partial<Plot>
  zoning: Partial<ZoningRules>
  feasibility: Partial<FeasibilityResults>
}
