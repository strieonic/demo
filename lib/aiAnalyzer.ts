import { generateObject } from 'ai'
import { anthropic } from '@ai-sdk/anthropic'
import { z } from 'zod'

export interface AnalysisInput {
  city: string
  plotArea: number
  fsi: number
  maxHeight: number
  soilType: string
  budget: number
  buildingType: string
}

export const AIAnalysisOutputSchema = z.object({
  score: z.number().min(0).max(100),
  estimated_cost: z.string(),
  foundation_recommendation: z.string(),
  structural_notes: z.string(),
  regulatory_notes: z.string(),
  risks: z.array(z.string()),
  opportunities: z.array(z.string()),
  construction_timeline_months: z.number(),
})

export type AIAnalysisOutput = z.infer<typeof AIAnalysisOutputSchema>

export async function analyzeWithClaude(
  input: AnalysisInput
): Promise<AIAnalysisOutput> {
  const systemPrompt = `You are a senior civil engineer and feasibility analyst specializing in Indian real estate development. 
Analyze construction projects with focus on:
1. Indian building codes and zoning regulations
2. Soil mechanics and foundation engineering
3. Construction cost indices for the given city
4. Market feasibility and development potential
5. Regulatory compliance and environmental factors

Provide practical, engineering-focused recommendations based on actual soil conditions and local regulations.`

  const userPrompt = `Analyze this construction project:

PROJECT DETAILS:
- City: ${input.city}
- Plot Area: ${input.plotArea} sqm
- FSI (Floor Space Index): ${input.fsi}
- Maximum Height: ${input.maxHeight} meters
- Soil Type: ${input.soilType}
- Budget: ₹${input.budget} Lakhs
- Building Type: ${input.buildingType}

Provide a structured engineering feasibility assessment.`

  try {
    const result = await generateObject({
      model: anthropic('claude-3-5-sonnet-20241022'),
      system: systemPrompt,
      prompt: userPrompt,
      schema: AIAnalysisOutputSchema,
    })

    return result.object as AIAnalysisOutput
  } catch (error) {
    console.error('Error analyzing with Claude:', error)
    throw error
  }
}
