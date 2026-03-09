'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useWizard } from '@/lib/wizardContext'
import { getAllCities } from '@/lib/zoningService'

const BUILDING_TYPES = ['Residential', 'Commercial', 'Mixed-Use', 'Industrial']
const SOIL_TYPES = ['Clay', 'Sandy', 'Rocky', 'Loam', 'Black Soil']

export function WizardStep1PlotInput() {
  const { plotData, updatePlotData, setCurrentStep } = useWizard()
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (field: string, value: string | number) => {
    updatePlotData({ [field]: value } as any)
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!plotData.city) newErrors.city = 'City is required'
    if (!plotData.plotArea || plotData.plotArea <= 0)
      newErrors.plotArea = 'Plot area must be greater than 0'
    if (!plotData.soilType) newErrors.soilType = 'Soil type is required'
    if (!plotData.buildingType)
      newErrors.buildingType = 'Building type is required'
    if (!plotData.budget || plotData.budget <= 0)
      newErrors.budget = 'Budget must be greater than 0'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validate()) {
      setCurrentStep(1)
    }
  }

  const cities = getAllCities()

  return (
    <Card className="w-full max-w-2xl mx-auto p-8">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Plot Survey
          </h2>
          <p className="text-muted-foreground">
            Enter your land plot details for feasibility analysis
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="city" className="text-base font-medium">
              City
            </Label>
            <Select value={plotData.city || ''} onValueChange={(v) => handleChange('city', v)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select city" />
              </SelectTrigger>
              <SelectContent>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.city && (
              <p className="text-red-500 text-sm mt-1">{errors.city}</p>
            )}
          </div>

          <div>
            <Label htmlFor="plotArea" className="text-base font-medium">
              Plot Area (sqm)
            </Label>
            <Input
              id="plotArea"
              type="number"
              placeholder="e.g., 2000"
              value={plotData.plotArea || ''}
              onChange={(e) => handleChange('plotArea', parseFloat(e.target.value))}
              className="mt-2"
            />
            {errors.plotArea && (
              <p className="text-red-500 text-sm mt-1">{errors.plotArea}</p>
            )}
          </div>

          <div>
            <Label htmlFor="soilType" className="text-base font-medium">
              Soil Type
            </Label>
            <Select value={plotData.soilType || ''} onValueChange={(v) => handleChange('soilType', v)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select soil type" />
              </SelectTrigger>
              <SelectContent>
                {SOIL_TYPES.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.soilType && (
              <p className="text-red-500 text-sm mt-1">{errors.soilType}</p>
            )}
          </div>

          <div>
            <Label htmlFor="buildingType" className="text-base font-medium">
              Building Type
            </Label>
            <Select
              value={plotData.buildingType || ''}
              onValueChange={(v) => handleChange('buildingType', v)}
            >
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select building type" />
              </SelectTrigger>
              <SelectContent>
                {BUILDING_TYPES.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.buildingType && (
              <p className="text-red-500 text-sm mt-1">{errors.buildingType}</p>
            )}
          </div>

          <div>
            <Label htmlFor="budget" className="text-base font-medium">
              Budget (₹ Lakhs)
            </Label>
            <Input
              id="budget"
              type="number"
              placeholder="e.g., 200"
              value={plotData.budget || ''}
              onChange={(e) => handleChange('budget', parseFloat(e.target.value))}
              className="mt-2"
            />
            {errors.budget && (
              <p className="text-red-500 text-sm mt-1">{errors.budget}</p>
            )}
          </div>

          <div>
            <Label htmlFor="locationDetails" className="text-base font-medium">
              Location Details (Optional)
            </Label>
            <Input
              id="locationDetails"
              type="text"
              placeholder="e.g., Hinjewadi, near IT park"
              value={plotData.locationDetails || ''}
              onChange={(e) => handleChange('locationDetails', e.target.value)}
              className="mt-2"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-4">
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
