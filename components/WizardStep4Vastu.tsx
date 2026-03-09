'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useWizard } from '@/lib/wizardContext'

const PLOT_SHAPES = ['Square', 'Rectangular', 'L-shaped', 'T-shaped', 'Triangular']
const DIRECTIONS = ['North', 'South', 'East', 'West', 'North-East', 'North-West', 'South-East', 'South-West']
const SLOPES = ['Level', 'North-East', 'North', 'East', 'South-East', 'South', 'West', 'North-West']

export function WizardStep4Vastu() {
  const { vastuData, updateVastuData, setCurrentStep } = useWizard()
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (field: string, value: string) => {
    updateVastuData({ [field]: value })
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!vastuData.plotShape) newErrors.plotShape = 'Plot shape is required'
    if (!vastuData.plotDirection) newErrors.plotDirection = 'Plot direction is required'
    if (!vastuData.roadDirection) newErrors.roadDirection = 'Road direction is required'
    if (!vastuData.entranceDirection)
      newErrors.entranceDirection = 'Entrance direction is required'
    if (!vastuData.slope) newErrors.slope = 'Slope is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validate()) {
      setCurrentStep(4)
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto p-8">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Vastu Analysis
          </h2>
          <p className="text-muted-foreground">
            Provide plot orientation details for Vastu recommendations
          </p>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            Vastu analysis provides traditional recommendations for optimal property
            orientation and layout.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <Label className="text-base font-medium">Plot Shape</Label>
            <Select value={vastuData.plotShape || ''} onValueChange={(v) => handleChange('plotShape', v)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select plot shape" />
              </SelectTrigger>
              <SelectContent>
                {PLOT_SHAPES.map((shape) => (
                  <SelectItem key={shape} value={shape}>
                    {shape}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.plotShape && (
              <p className="text-red-500 text-sm mt-1">{errors.plotShape}</p>
            )}
          </div>

          <div>
            <Label className="text-base font-medium">Plot Direction</Label>
            <Select value={vastuData.plotDirection || ''} onValueChange={(v) => handleChange('plotDirection', v)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select plot direction" />
              </SelectTrigger>
              <SelectContent>
                {DIRECTIONS.map((dir) => (
                  <SelectItem key={dir} value={dir}>
                    {dir}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.plotDirection && (
              <p className="text-red-500 text-sm mt-1">{errors.plotDirection}</p>
            )}
          </div>

          <div>
            <Label className="text-base font-medium">Road Direction</Label>
            <Select value={vastuData.roadDirection || ''} onValueChange={(v) => handleChange('roadDirection', v)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select road direction" />
              </SelectTrigger>
              <SelectContent>
                {DIRECTIONS.map((dir) => (
                  <SelectItem key={dir} value={dir}>
                    {dir}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.roadDirection && (
              <p className="text-red-500 text-sm mt-1">{errors.roadDirection}</p>
            )}
          </div>

          <div>
            <Label className="text-base font-medium">Main Entrance Direction</Label>
            <Select
              value={vastuData.entranceDirection || ''}
              onValueChange={(v) => handleChange('entranceDirection', v)}
            >
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select entrance direction" />
              </SelectTrigger>
              <SelectContent>
                {DIRECTIONS.map((dir) => (
                  <SelectItem key={dir} value={dir}>
                    {dir}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.entranceDirection && (
              <p className="text-red-500 text-sm mt-1">{errors.entranceDirection}</p>
            )}
          </div>

          <div>
            <Label className="text-base font-medium">Plot Slope</Label>
            <Select value={vastuData.slope || ''} onValueChange={(v) => handleChange('slope', v)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select slope direction" />
              </SelectTrigger>
              <SelectContent>
                {SLOPES.map((slope) => (
                  <SelectItem key={slope} value={slope}>
                    {slope}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.slope && (
              <p className="text-red-500 text-sm mt-1">{errors.slope}</p>
            )}
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            onClick={() => setCurrentStep(2)}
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
            Analyze
          </Button>
        </div>
      </div>
    </Card>
  )
}
