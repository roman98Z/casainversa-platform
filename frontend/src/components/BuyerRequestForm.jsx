import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Checkbox } from '@/components/ui/checkbox.jsx'
import { Slider } from '@/components/ui/slider.jsx'
import { MapPin, Euro, Home, Bed, Bath, Car, Leaf, Wifi, Sun, TreePine } from 'lucide-react'

const BuyerRequestForm = () => {
  const [formData, setFormData] = useState({
    propertyType: '',
    location: '',
    budgetRange: [200000, 500000],
    sizeRange: [60, 120],
    rooms: '',
    bathrooms: '',
    features: [],
    notes: '',
    name: '',
    email: '',
    phone: ''
  })

  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 4

  const propertyTypes = [
    { value: 'appartamento', label: 'Appartamento' },
    { value: 'villa', label: 'Villa' },
    { value: 'attico', label: 'Attico' },
    { value: 'rustico', label: 'Rustico' },
    { value: 'loft', label: 'Loft' },
    { value: 'altro', label: 'Altro' }
  ]

  const features = [
    { id: 'giardino', label: 'Giardino privato', icon: TreePine },
    { id: 'terrazzo', label: 'Terrazzo/Balcone', icon: Sun },
    { id: 'box', label: 'Box auto/Posto auto', icon: Car },
    { id: 'ascensore', label: 'Ascensore', icon: Home },
    { id: 'cantina', label: 'Cantina', icon: Home },
    { id: 'aria', label: 'Aria condizionata', icon: Wifi },
    { id: 'riscaldamento', label: 'Riscaldamento autonomo', icon: Leaf },
    { id: 'vista', label: 'Vista panoramica', icon: Sun }
  ]

  const handleFeatureChange = (featureId, checked) => {
    setFormData(prev => ({
      ...prev,
      features: checked 
        ? [...prev.features, featureId]
        : prev.features.filter(f => f !== featureId)
    }))
  }

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Qui si gestirebbe l'invio del form
    alert('Richiesta inviata con successo! Ti contatteremo presto con le prime proposte.')
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-bold">Che tipo di casa stai cercando?</h3>
              <p className="text-muted-foreground">Iniziamo con le informazioni di base</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="propertyType" className="flex items-center space-x-2 mb-2">
                  <Home className="h-4 w-4" />
                  <span>Tipo di immobile</span>
                </Label>
                <Select value={formData.propertyType} onValueChange={(value) => setFormData(prev => ({...prev, propertyType: value}))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleziona il tipo di immobile" />
                  </SelectTrigger>
                  <SelectContent>
                    {propertyTypes.map(type => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="location" className="flex items-center space-x-2 mb-2">
                  <MapPin className="h-4 w-4" />
                  <span>Località desiderata</span>
                </Label>
                <Input
                  id="location"
                  placeholder="es. Milano Centro, Roma EUR, Firenze..."
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({...prev, location: e.target.value}))}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="flex items-center space-x-2 mb-2">
                    <Bed className="h-4 w-4" />
                    <span>Numero di locali</span>
                  </Label>
                  <Select value={formData.rooms} onValueChange={(value) => setFormData(prev => ({...prev, rooms: value}))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Locali" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1+</SelectItem>
                      <SelectItem value="2">2+</SelectItem>
                      <SelectItem value="3">3+</SelectItem>
                      <SelectItem value="4">4+</SelectItem>
                      <SelectItem value="5">5+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="flex items-center space-x-2 mb-2">
                    <Bath className="h-4 w-4" />
                    <span>Numero di bagni</span>
                  </Label>
                  <Select value={formData.bathrooms} onValueChange={(value) => setFormData(prev => ({...prev, bathrooms: value}))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Bagni" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1+</SelectItem>
                      <SelectItem value="2">2+</SelectItem>
                      <SelectItem value="3">3+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-bold">Qual è il tuo budget?</h3>
              <p className="text-muted-foreground">Definisci il range di prezzo e dimensioni</p>
            </div>
            
            <div className="space-y-6">
              <div>
                <Label className="flex items-center space-x-2 mb-4">
                  <Euro className="h-4 w-4" />
                  <span>Budget (€{formData.budgetRange[0].toLocaleString()} - €{formData.budgetRange[1].toLocaleString()})</span>
                </Label>
                <Slider
                  value={formData.budgetRange}
                  onValueChange={(value) => setFormData(prev => ({...prev, budgetRange: value}))}
                  max={1000000}
                  min={50000}
                  step={10000}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground mt-2">
                  <span>€50.000</span>
                  <span>€1.000.000+</span>
                </div>
              </div>

              <div>
                <Label className="flex items-center space-x-2 mb-4">
                  <Home className="h-4 w-4" />
                  <span>Superficie ({formData.sizeRange[0]}mq - {formData.sizeRange[1]}mq)</span>
                </Label>
                <Slider
                  value={formData.sizeRange}
                  onValueChange={(value) => setFormData(prev => ({...prev, sizeRange: value}))}
                  max={300}
                  min={30}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground mt-2">
                  <span>30mq</span>
                  <span>300mq+</span>
                </div>
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-bold">Caratteristiche desiderate</h3>
              <p className="text-muted-foreground">Seleziona le caratteristiche che preferisci</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {features.map(feature => {
                const IconComponent = feature.icon
                return (
                  <div key={feature.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                    <Checkbox
                      id={feature.id}
                      checked={formData.features.includes(feature.id)}
                      onCheckedChange={(checked) => handleFeatureChange(feature.id, checked)}
                    />
                    <IconComponent className="h-4 w-4 text-primary" />
                    <Label htmlFor={feature.id} className="cursor-pointer flex-1">
                      {feature.label}
                    </Label>
                  </div>
                )
              })}
            </div>

            <div>
              <Label htmlFor="notes" className="mb-2 block">Note aggiuntive (opzionale)</Label>
              <Textarea
                id="notes"
                placeholder="es. vicino a scuole, silenzioso, esposizione sud..."
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({...prev, notes: e.target.value}))}
                rows={3}
              />
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-bold">I tuoi contatti</h3>
              <p className="text-muted-foreground">Come possiamo contattarti con le proposte?</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Nome e Cognome</Label>
                <Input
                  id="name"
                  placeholder="Il tuo nome completo"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({...prev, name: e.target.value}))}
                />
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="la-tua-email@esempio.com"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                />
              </div>

              <div>
                <Label htmlFor="phone">Telefono (opzionale)</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+39 123 456 7890"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({...prev, phone: e.target.value}))}
                />
              </div>
            </div>

            <div className="bg-muted/30 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Riepilogo della tua richiesta:</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• {formData.propertyType || 'Tipo non specificato'} in {formData.location || 'località da definire'}</li>
                <li>• Budget: €{formData.budgetRange[0].toLocaleString()} - €{formData.budgetRange[1].toLocaleString()}</li>
                <li>• Superficie: {formData.sizeRange[0]}mq - {formData.sizeRange[1]}mq</li>
                <li>• {formData.rooms || 'N/A'} locali, {formData.bathrooms || 'N/A'} bagni</li>
                {formData.features.length > 0 && (
                  <li>• Caratteristiche: {formData.features.length} selezionate</li>
                )}
              </ul>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-center">Pubblica la tua richiesta</CardTitle>
        <CardDescription className="text-center">
          Compila il form e lascia che i venditori ti trovino
        </CardDescription>
        
        {/* Progress Bar */}
        <div className="flex items-center justify-center space-x-2 mt-4">
          {Array.from({ length: totalSteps }, (_, i) => (
            <div
              key={i}
              className={`w-8 h-2 rounded-full transition-colors ${
                i + 1 <= currentStep ? 'bg-primary' : 'bg-muted'
              }`}
            />
          ))}
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Passo {currentStep} di {totalSteps}
        </p>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit}>
          {renderStep()}
          
          <div className="flex justify-between mt-8">
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
            >
              Indietro
            </Button>
            
            {currentStep < totalSteps ? (
              <Button type="button" onClick={nextStep}>
                Avanti
              </Button>
            ) : (
              <Button type="submit" className="btn-primary">
                Invia Richiesta
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export default BuyerRequestForm

