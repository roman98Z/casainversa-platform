import React from 'react'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Star, Quote, TrendingUp, Users, Clock, CheckCircle } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Marco Rossi",
      role: "Acquirente Soddisfatto",
      location: "Milano",
      text: "Grazie a CasaInversa ho trovato la casa perfetta in meno di un mese, senza lo stress delle ricerche infinite! Il sistema di matching è incredibilmente preciso.",
      rating: 5,
      propertyType: "Appartamento 3 locali",
      timeToMatch: "18 ore"
    },
    {
      id: 2,
      name: "Elena Bianchi",
      role: "Venditore Efficace",
      location: "Roma",
      text: "Ho venduto il mio immobile in tempi record, raggiungendo acquirenti realmente interessati. Un servizio eccezionale che ha superato le mie aspettative!",
      rating: 5,
      propertyType: "Villa 200mq",
      timeToMatch: "2 giorni"
    },
    {
      id: 3,
      name: "Giuseppe Verdi",
      role: "Acquirente Soddisfatto",
      location: "Firenze",
      text: "Finalmente un modo intelligente di cercare casa! Non più ore perse a scorrere annunci. I venditori mi hanno contattato direttamente con proposte perfette.",
      rating: 5,
      propertyType: "Attico con terrazzo",
      timeToMatch: "12 ore"
    },
    {
      id: 4,
      name: "Anna Lombardi",
      role: "Agente Immobiliare",
      location: "Torino",
      text: "Come agente, CasaInversa ha rivoluzionato il mio lavoro. Ora raggiungo clienti qualificati e interessati, aumentando significativamente il tasso di successo.",
      rating: 5,
      propertyType: "Portfolio immobili",
      timeToMatch: "Costante"
    }
  ]

  const stats = [
    {
      icon: Users,
      value: "2.500+",
      label: "Richieste pubblicate",
      description: "nell'ultimo mese",
      color: "text-blue-600"
    },
    {
      icon: TrendingUp,
      value: "87%",
      label: "Matching riusciti",
      description: "tasso di successo",
      color: "text-green-600"
    },
    {
      icon: Clock,
      value: "24h",
      label: "Tempo medio",
      description: "per la prima proposta",
      color: "text-orange-600"
    },
    {
      icon: CheckCircle,
      value: "95%",
      label: "Clienti soddisfatti",
      description: "raccomanderebbero il servizio",
      color: "text-purple-600"
    }
  ]

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ))
  }

  return (
    <div className="w-full space-y-16">
      {/* Statistiche */}
      <div className="text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl font-bold">I Numeri Parlano Chiaro</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Migliaia di persone hanno già trovato la loro casa ideale grazie a CasaInversa
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <Card key={index} className="feature-card hover-lift">
                <CardContent className="p-6 text-center">
                  <div className="space-y-3">
                    <div className={`w-12 h-12 mx-auto rounded-full bg-muted/30 flex items-center justify-center ${stat.color}`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                      <p className="font-semibold text-foreground">{stat.label}</p>
                      <p className="text-sm text-muted-foreground">{stat.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Testimonianze */}
      <div className="text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl font-bold">Dicono di Noi</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Le esperienze reali di chi ha già utilizzato CasaInversa per trovare o vendere casa
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="feature-card hover-lift text-left">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Quote Icon */}
                  <Quote className="h-8 w-8 text-primary opacity-50" />
                  
                  {/* Testimonial Text */}
                  <p className="text-foreground leading-relaxed italic">
                    "{testimonial.text}"
                  </p>
                  
                  {/* Rating */}
                  <div className="flex items-center space-x-1">
                    {renderStars(testimonial.rating)}
                  </div>
                  
                  {/* Property Info */}
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="text-xs">
                      {testimonial.propertyType}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      Match in {testimonial.timeToMatch}
                    </Badge>
                  </div>
                  
                  {/* Author Info */}
                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-foreground">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Call to Action con Social Proof */}
      <div className="text-center space-y-6 bg-muted/30 rounded-2xl p-8">
        <div className="space-y-4">
          <h3 className="text-3xl font-bold">Unisciti a Migliaia di Persone Soddisfatte</h3>
          <p className="text-lg text-muted-foreground">
            Inizia la tua ricerca oggi e scopri quanto può essere semplice trovare la casa perfetta
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <span>Gratuito per gli acquirenti</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <span>Nessun impegno</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <span>Risultati in 24h</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Testimonials

