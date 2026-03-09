'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useWizard } from '@/lib/wizardContext'
import { getZoningRules } from '@/lib/zoningService'
import { AlertCircle } from 'lucide-react'

export function WizardStep2Zoning() {
  const { plotData, zoningData, updateZoningData, setCurrentStep } = useWizard()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (plotData.city) {
      const rules = getZoningRules(plotData.city)
      updateZoningData({
        fsi: rules.fsi,
        maxHeight: rules.maxHeight,
        setback: rules.setback,
        roadWidth: rules.roadWidth,
        landUse: rules.landUse,
        parkingRatio: rules.parkingRatio,
      })
      setIsLoading(false)
    }
  }, [plotData.city])

  const handleChange = (field: string, value: number | string) => {
    updateZoningData({ [field]: value } as any)
  }

  if (isLoading) {
    return (
      <Card className="w-full max-w-2xl mx-auto p-8">
        <div className="text-center">
          <p className="text-muted-foreground">Loading zoning regulations...</p>
        </div>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-2xl mx-auto p-8">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Zoning Rules
          </h2>
          <p className="text-muted-foreground">
            Confirm or adjust zoning regulations for {plotData.city}
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-blue-700">
            These are standard zoning rules for {plotData.city}. Verify with local
            municipal regulations for your specific plot.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <Label className="text-base font-medium">
              FSI (Floor Space Index)
            </Label>
            <Input
              type="number"
              step="0.1"
              value={zoningData.fsi || 0}
              onChange={(e) => handleChange('fsi', parseFloat(e.target.value))}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Maximum building area / plot area
            </p>
          </div>

          <div>
            <Label className="text-base font-medium">
              Maximum Height (meters)
            </Label>
            <Input
              type="number"
              value={zoningData.maxHeight || 0}
              onChange={(e) => handleChange('maxHeight', parseFloat(e.target.value))}
              className="mt-2"
            />
          </div>

          <div>
            <Label className="text-base font-medium">
              Front Setback (meters)
            </Label>
            <Input
              type="number"
              value={zoningData.setback || 0}
              onChange={(e) => handleChange('setback', parseFloat(e.target.value))}
              className="mt-2"
            />
          </div>

          <div>
            <Label className="text-base font-medium">
              Road Width (meters)
            </Label>
            <Input
              type="number"
              value={zoningData.roadWidth || 0}
              onChange={(e) => handleChange('roadWidth', parseFloat(e.target.value))}
              className="mt-2"
            />
          </div>

          <div>
            <Label className="text-base font-medium">
              Land Use Type
            </Label>
            <Input
              type="text"
              value={zoningData.landUse || ''}
              onChange={(e) => handleChange('landUse', e.target.value)}
              className="mt-2"
            />
          </div>

          <div>
            <Label className="text-base font-medium">
              Parking Ratio
            </Label>
            <Input
              type="number"
              step="0.1"
              value={zoningData.parkingRatio || 0}
              onChange={(e) => handleChange('parkingRatio', parseFloat(e.target.value))}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Number of parking spaces per unit
            </p>
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            onClick={() => setCurrentStep(0)}
            variant="outline"
            className="flex-1 text-base"
            size="lg"
          >
            Back
          </Button>
          <Button
            onClick={() => setCurrentStep(2)}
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
