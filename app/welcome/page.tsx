'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { ArrowRight, BarChart3, Zap, Shield, FileText } from 'lucide-react'

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-700">
        <h1 className="text-2xl font-bold">Smart Structure AI</h1>
        <div className="flex gap-4">
          <Link href="/auth/login">
            <Button variant="outline" className="text-white border-slate-600 hover:bg-slate-800">
              Sign In
            </Button>
          </Link>
          <Link href="/auth/signup">
            <Button className="bg-blue-600 hover:bg-blue-700">
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="space-y-8 mb-16">
          <div className="space-y-4">
            <h2 className="text-5xl font-bold leading-tight">
              Professional Land Feasibility Analysis
            </h2>
            <p className="text-xl text-slate-300">
              AI-powered engineering insights for civil engineers and real estate developers. 
              Analyze soil conditions, zoning regulations, financial viability, and vastu alignment 
              with institutional-grade accuracy.
            </p>
          </div>

          <div className="flex gap-4">
            <Link href="/">
              <Button className="bg-blue-600 hover:bg-blue-700 text-lg px-8 gap-2" size="lg">
                Start Analysis <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button variant="outline" className="text-white border-slate-600 hover:bg-slate-800 text-lg px-8" size="lg">
              Learn More
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <Card className="bg-slate-800 border-slate-700 p-6 hover:bg-slate-750 transition">
            <BarChart3 className="w-8 h-8 text-blue-400 mb-4" />
            <h3 className="font-semibold mb-2">Feasibility Analysis</h3>
            <p className="text-sm text-slate-300">
              Calculate buildable area, FSI utilization, parking requirements, and more
            </p>
          </Card>

          <Card className="bg-slate-800 border-slate-700 p-6 hover:bg-slate-750 transition">
            <Zap className="w-8 h-8 text-yellow-400 mb-4" />
            <h3 className="font-semibold mb-2">AI Engineering</h3>
            <p className="text-sm text-slate-300">
              Claude AI provides foundation recommendations and structural analysis
            </p>
          </Card>

          <Card className="bg-slate-800 border-slate-700 p-6 hover:bg-slate-750 transition">
            <Shield className="w-8 h-8 text-green-400 mb-4" />
            <h3 className="font-semibold mb-2">Financial Planning</h3>
            <p className="text-sm text-slate-300">
              ROI calculations, cost breakdown, and investment analysis
            </p>
          </Card>

          <Card className="bg-slate-800 border-slate-700 p-6 hover:bg-slate-750 transition">
            <FileText className="w-8 h-8 text-purple-400 mb-4" />
            <h3 className="font-semibold mb-2">PDF Reports</h3>
            <p className="text-sm text-slate-300">
              Generate professional feasibility reports for stakeholders
            </p>
          </Card>
        </div>

        {/* Analysis Flow */}
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-12 mb-20">
          <h2 className="text-2xl font-bold mb-8 text-center">How It Works</h2>
          <div className="grid grid-cols-5 gap-4 md:gap-2">
            {[
              { num: '1', title: 'Plot Input', desc: 'Enter location & area' },
              { num: '2', title: 'Zoning', desc: 'Get regulations' },
              { num: '3', title: 'Financial', desc: 'Set costs' },
              { num: '4', title: 'Vastu', desc: 'Orientation analysis' },
              { num: '5', title: 'Results', desc: 'Comprehensive report' },
            ].map((step, idx) => (
              <div key={idx} className="text-center">
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto font-bold text-lg mb-3">
                  {step.num}
                </div>
                <p className="font-semibold text-sm mb-1">{step.title}</p>
                <p className="text-xs text-slate-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center space-y-6">
          <h2 className="text-3xl font-bold">Ready to Analyze Your Project?</h2>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Join developers and engineers using Smart Structure AI for land feasibility analysis
          </p>
          <Link href="/">
            <Button className="bg-blue-600 hover:bg-blue-700 text-lg px-8 gap-2" size="lg">
              Start Free Analysis <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-700 mt-20 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center text-slate-400 text-sm">
          <p>Smart Structure AI • Professional Engineering Analysis Platform</p>
        </div>
      </footer>
    </div>
  )
}
