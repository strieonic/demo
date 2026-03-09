import { NextRequest, NextResponse } from 'next/server'
import { analyzeWithClaude, AnalysisInput } from '@/lib/aiAnalyzer'

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as AnalysisInput

    const result = await analyzeWithClaude(body)

    return NextResponse.json(result)
  } catch (error) {
    console.error('[API] Analysis error:', error)
    return NextResponse.json(
      { error: 'Failed to analyze project' },
      { status: 500 }
    )
  }
}
