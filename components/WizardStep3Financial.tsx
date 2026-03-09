'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useWizard } from '@/lib/wizardContext'

const CITY_COSTS: Record<string, { costPerSqm: number; landValuePerSqm: number; marketValuePerSqm: number }> = {
  'Pune': { costPerSqm: 2500, landValuePerSqm: 8000, marketValuePerSqm: 12000 },
  'Mumbai': { costPerSqm: 4000, landValuePerSqm: 15000, marketValuePerSqm: 20000 },
  'Bangalore': { costPerSqm: 3000, landValuePerSqm: 10000, marketValuePerSqm: 15000 },
  'Delhi': { costPerSqm: 3500, landValuePerSqm: 12000, marketValuePerSqm: 18000 },
  'Hyderabad': { costPerSqm: 2000, landValuePerSqm: 5000, marketValuePerSqm: 10000 },
  'Kolkata': { costPerSqm: 1800, landValuePerSqm: 4000, marketValuePerSqm: 8000 },
  'Chennai': { costPerSqm: 2200, landValuePerSqm: 6000, marketValuePerSqm: 11000 },
  'Jaipur': { costPerSqm: 1500, landValuePerSqm: 3500, marketValuePerSqm: 7000 },
  'Ahmedabad': { costPerSqm: 1800, landValuePerSqm: 4500, marketValuePerSqm: 8500 },
  'Lucknow': { costPerSqm: 1200, landValuePerSqm: 2500, marketValuePerSqm: 5000 },
}

export function WizardStep3Financial() {
  const { plotData, financialData, updateFinancialData, setCurrentStep } = useWizard()
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Get default costs for the city
  const defaultCosts = CITY_COSTS[plotData.city as string] || CITY_COSTS['Pune']

  const handleChange = (field: string, value: number) => {
    updateFinancialData({ [field]: value })
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!financialData.costPerSqm || financialData.costPerSqm <= 0)
      newErrors.costPerSqm = 'Cost per sqm is required'
    if (!financialData.landValuePerSqm || financialData.landValuePerSqm <= 0)
      newErrors.landValuePerSqm = 'Land value is required'
    if (!financialData.marketValuePerSqm || financialData.marketValuePerSqm <= 0)
      newErrors.marketValuePerSqm = 'Market value is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validate()) {
      setCurrentStep(3)
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto p-8">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Financial Parameters
          </h2>
          <p className="text-muted-foreground">
            Enter costs for investment analysis
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <p className="text-sm font-medium text-gray-700 mb-2">
            Suggested values for {plotData.city}:
          </p>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-600">Construction Cost</p>
              <p className="font-semibold">₹{defaultCosts.costPerSqm}/sqm</p>
            </div>
            <div>
              <p className="text-gray-600">Land Value</p>
              <p className="font-semibold">₹{defaultCosts.landValuePerSqm}/sqm</p>
            </div>
            <div>
              <p className="text-gray-600">Market Value</p>
              <p className="font-semibold">₹{defaultCosts.marketValuePerSqm}/sqm</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="costPerSqm" className="text-base font-medium">
              Construction Cost (₹/sqm)
            </Label>
            <Input
              id="costPerSqm"
              type="number"
              placeholder={defaultCosts.costPerSqm.toString()}
              value={financialData.costPerSqm || ''}
              onChange={(e) => handleChange('costPerSqm', parseFloat(e.target.value))}
              className="mt-2"
            />
            {errors.costPerSqm && (
              <p className="text-red-500 text-sm mt-1">{errors.costPerSqm}</p>
            )}
          </div>

          <div>
            <Label htmlFor="landValuePerSqm" className="text-base font-medium">
              Land Value (₹/sqm)
            </Label>
            <Input
              id="landValuePerSqm"
              type="number"
              placeholder={defaultCosts.landValuePerSqm.toString()}
              value={financialData.landValuePerSqm || ''}
              onChange={(e) => handleChange('landValuePerSqm', parseFloat(e.target.value))}
              className="mt-2"
            />
            {errors.landValuePerSqm && (
              <p className="text-red-500 text-sm mt-1">{errors.landValuePerSqm}</p>
            )}
          </div>

          <div>
            <Label htmlFor="marketValuePerSqm" className="text-base font-medium">
              Market Value (₹/sqm)
            </Label>
            <Input
              id="marketValuePerSqm"
              type="number"
              placeholder={defaultCosts.marketValuePerSqm.toString()}
              value={financialData.marketValuePerSqm || ''}
              onChange={(e) => handleChange('marketValuePerSqm', parseFloat(e.target.value))}
              className="mt-2"
            />
            {errors.marketValuePerSqm && (
              <p className="text-red-500 text-sm mt-1">{errors.marketValuePerSqm}</p>
            )}
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            onClick={() => setCurrentStep(1)}
            variant="outline"
            className="flex-1 text-base"
            size="lg"
          >
            Back
          </Button>
          <Button
            onClick={handleNext}
            className="flex-1 bg-primary hover:bg-primary/90 text-base"
            size="lg"
          >
            Next
          </Button>
        </div>
      </div>
    </Card>
  )
}
