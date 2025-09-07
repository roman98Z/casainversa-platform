import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  User, 
  Search, 
  Bell, 
  MessageCircle, 
  CheckCircle, 
  ArrowRight,
  Home,
  MapPin,
  Euro,
  Clock
} from 'lucide-react'

const InteractiveDemo = () => {
  const [currentStep, setCurrentStep] = useState('buyer')
  const [showNotification, setShowNotification] = useState(false)
  const [showProposal, setShowProposal] = useState(false)

  const steps = [
    { id: 'buyer', title: 'Acquirente', icon: User },
    { id: 'matching', title: 'Matching', icon: Search },
    { id: 'seller', title: 'Venditore', icon: Home },
    { id: 'proposal', title: 'Proposta', icon: MessageCircle }
  ]

  const handleNextStep = () => {
    const currentIndex = steps.findIndex(step => step.id === currentStep)
    if (currentIndex < steps.length - 1) {
      const nextStep = steps[currentIndex + 1]
      setCurrentStep(nextStep.id)
      
      // Trigger animations based on step
      if (nextStep.id === 'seller') {
        setTimeout(() => setShowNotification(true), 500)
      }
      if (nextStep.id === 'proposal') {
        setTimeout(() => setShowProposal(true), 500)
      }
    }
  }

  const resetDemo = () => {
    setCurrentStep('buyer')
    setShowNotification(false)
    setShowProposal(false)
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 'buyer':
        return (
          <Card className="w-full max-w-md mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5 text-primary" />
                <span>Crea la tua richiesta</span>
              </CardTitle>
              <CardDescription>L'acquirente definisce le sue esigenze</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm">Tipo immobile:</span>
                  <Badge>Appartamento</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm">Località:</span>
                  <Badge>Milano Centro</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm">Budget:</span>
                  <Badge>€300-400k</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm">Superficie:</span>
                  <Badge>80-100mq</Badge>
                </div>
              </div>
              <Button className="w-full btn-primary" onClick={handleNextStep}>
                Pubblica Richiesta <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        )

      case 'matching':
        return (
          <Card className="w-full max-w-md mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Search className="h-5 w-5 text-primary animate-spin" />
                <span>Matching in corso...</span>
              </CardTitle>
              <CardDescription>Il nostro algoritmo cerca i venditori perfetti</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm">Analisi delle preferenze completata</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm">Database immobili scansionato</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <Clock className="h-5 w-5 text-blue-600 animate-pulse" />
                  <span className="text-sm">Notifica ai venditori in corso...</span>
                </div>
              </div>
              <Button className="w-full btn-primary" onClick={handleNextStep}>
                Continua <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        )

      case 'seller':
        return (
          <Card className="w-full max-w-md mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Home className="h-5 w-5 text-primary" />
                <span>Dashboard Venditore</span>
                {showNotification && (
                  <Badge className="bg-red-100 text-red-800 animate-pulse">
                    <Bell className="h-3 w-3 mr-1" />
                    Nuovo!
                  </Badge>
                )}
              </CardTitle>
              <CardDescription>Il venditore riceve una notifica di match</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {showNotification ? (
                <div className="space-y-3">
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg animate-fade-in">
                    <div className="flex items-start space-x-3">
                      <Bell className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-blue-900">Nuovo Match!</h4>
                        <p className="text-sm text-blue-700 mt-1">
                          Un acquirente cerca un appartamento che corrisponde al tuo immobile in Via Brera
                        </p>
                        <div className="flex items-center space-x-2 mt-2">
                          <Badge variant="outline" className="text-xs">95% match</Badge>
                          <Badge variant="outline" className="text-xs">Milano Centro</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full btn-primary" onClick={handleNextStep}>
                    Invia Proposta <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="animate-pulse">
                    <div className="h-4 bg-muted rounded w-3/4 mx-auto mb-2"></div>
                    <div className="h-4 bg-muted rounded w-1/2 mx-auto"></div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )

      case 'proposal':
        return (
          <Card className="w-full max-w-md mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageCircle className="h-5 w-5 text-primary" />
                <span>Proposta Ricevuta</span>
              </CardTitle>
              <CardDescription>L'acquirente visualizza la proposta del venditore</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {showProposal ? (
                <div className="space-y-4 animate-fade-in">
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <Home className="h-5 w-5 text-green-600 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-green-900">Appartamento Via Brera 15</h4>
                        <div className="space-y-2 mt-2">
                          <div className="flex items-center space-x-2 text-sm text-green-700">
                            <MapPin className="h-4 w-4" />
                            <span>Milano Centro</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-green-700">
                            <Euro className="h-4 w-4" />
                            <span>€350.000</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-green-700">
                            <Home className="h-4 w-4" />
                            <span>85mq • 3 locali • 2 bagni</span>
                          </div>
                        </div>
                        <div className="flex space-x-2 mt-3">
                          <Button size="sm" className="btn-primary">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Interessato
                          </Button>
                          <Button size="sm" variant="outline">
                            Dettagli
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full" variant="outline" onClick={resetDemo}>
                    Ricomincia Demo
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="animate-pulse">
                    <div className="h-4 bg-muted rounded w-3/4 mx-auto mb-2"></div>
                    <div className="h-4 bg-muted rounded w-1/2 mx-auto"></div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )

      default:
        return null
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Progress Steps */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        {steps.map((step, index) => {
          const IconComponent = step.icon
          const isActive = step.id === currentStep
          const isCompleted = steps.findIndex(s => s.id === currentStep) > index
          
          return (
            <div key={step.id} className="flex items-center">
              <div className={`
                flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all
                ${isActive ? 'border-primary bg-primary text-primary-foreground' : 
                  isCompleted ? 'border-green-500 bg-green-500 text-white' : 
                  'border-muted bg-background text-muted-foreground'}
              `}>
                <IconComponent className="h-5 w-5" />
              </div>
              <div className="ml-2 hidden sm:block">
                <p className={`text-sm font-medium ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                  {step.title}
                </p>
              </div>
              {index < steps.length - 1 && (
                <ArrowRight className="h-4 w-4 text-muted-foreground mx-4" />
              )}
            </div>
          )
        })}
      </div>

      {/* Step Content */}
      <div className="min-h-[400px] flex items-center justify-center">
        {renderStepContent()}
      </div>
    </div>
  )
}

export default InteractiveDemo

