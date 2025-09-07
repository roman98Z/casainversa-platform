import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  Bell, 
  Eye, 
  Send, 
  CheckCircle, 
  XCircle, 
  Clock, 
  MapPin, 
  Euro, 
  Home, 
  Bed, 
  Bath,
  TrendingUp,
  Users,
  MessageSquare
} from 'lucide-react'

const SellerDashboard = () => {
  const [selectedRequest, setSelectedRequest] = useState(null)

  // Dati mockup per le richieste degli acquirenti
  const buyerRequests = [
    {
      id: 1,
      type: 'Appartamento',
      location: 'Milano Centro',
      budget: '300-400k',
      size: '80-100mq',
      rooms: '3+',
      bathrooms: '2+',
      features: ['Terrazzo', 'Box auto', 'Ascensore'],
      matchPercentage: 95,
      timeAgo: '2 ore fa',
      status: 'new'
    },
    {
      id: 2,
      type: 'Villa',
      location: 'Roma Nord',
      budget: '500-700k',
      size: '150-200mq',
      rooms: '4+',
      bathrooms: '3+',
      features: ['Giardino', 'Piscina', 'Vista panoramica'],
      matchPercentage: 88,
      timeAgo: '5 ore fa',
      status: 'new'
    },
    {
      id: 3,
      type: 'Attico',
      location: 'Firenze Centro',
      budget: '400-600k',
      size: '100-120mq',
      rooms: '3+',
      bathrooms: '2+',
      features: ['Terrazzo', 'Vista panoramica', 'Aria condizionata'],
      matchPercentage: 92,
      timeAgo: '1 giorno fa',
      status: 'viewed'
    }
  ]

  // Dati mockup per le proposte inviate
  const sentProposals = [
    {
      id: 1,
      buyerRequest: 'Appartamento Milano Centro',
      propertyAddress: 'Via Brera 15, Milano',
      price: '€350.000',
      sentDate: '2 giorni fa',
      status: 'pending',
      views: 3
    },
    {
      id: 2,
      buyerRequest: 'Villa Roma Nord',
      propertyAddress: 'Via Cassia 120, Roma',
      price: '€580.000',
      sentDate: '1 settimana fa',
      status: 'accepted',
      views: 8
    },
    {
      id: 3,
      buyerRequest: 'Attico Firenze Centro',
      propertyAddress: 'Piazza Santo Spirito 5, Firenze',
      price: '€520.000',
      sentDate: '3 giorni fa',
      status: 'rejected',
      views: 2
    }
  ]

  const getStatusBadge = (status) => {
    switch (status) {
      case 'new':
        return <Badge className="bg-green-100 text-green-800">Nuovo</Badge>
      case 'viewed':
        return <Badge className="bg-blue-100 text-blue-800">Visualizzato</Badge>
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">In attesa</Badge>
      case 'accepted':
        return <Badge className="bg-green-100 text-green-800">Accettata</Badge>
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800">Rifiutata</Badge>
      default:
        return <Badge>Sconosciuto</Badge>
    }
  }

  const handleSendProposal = (requestId) => {
    alert(`Proposta inviata per la richiesta #${requestId}`)
  }

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      {/* Header Dashboard */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Dashboard Venditore</h2>
          <p className="text-muted-foreground">Gestisci le richieste e le tue proposte</p>
        </div>
        <div className="flex items-center space-x-2">
          <Bell className="h-5 w-5 text-primary" />
          <Badge className="bg-red-100 text-red-800">3 nuove</Badge>
        </div>
      </div>

      {/* Statistiche Rapide */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-sm text-muted-foreground">Nuove richieste</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Send className="h-8 w-8 text-accent" />
              <div>
                <p className="text-2xl font-bold">8</p>
                <p className="text-sm text-muted-foreground">Proposte inviate</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold">3</p>
                <p className="text-sm text-muted-foreground">Accettate</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-chart-4" />
              <div>
                <p className="text-2xl font-bold">75%</p>
                <p className="text-sm text-muted-foreground">Tasso successo</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs per Richieste e Proposte */}
      <Tabs defaultValue="requests" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="requests">Richieste Acquirenti</TabsTrigger>
          <TabsTrigger value="proposals">Le Tue Proposte</TabsTrigger>
        </TabsList>
        
        <TabsContent value="requests" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Nuove Richieste di Matching</h3>
            <Badge className="bg-primary/10 text-primary">
              {buyerRequests.filter(r => r.status === 'new').length} nuove
            </Badge>
          </div>
          
          <div className="grid gap-4">
            {buyerRequests.map(request => (
              <Card key={request.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center space-x-3">
                        <Home className="h-5 w-5 text-primary" />
                        <h4 className="font-semibold text-lg">{request.type}</h4>
                        {getStatusBadge(request.status)}
                        <div className="flex items-center space-x-1 text-green-600">
                          <TrendingUp className="h-4 w-4" />
                          <span className="text-sm font-medium">{request.matchPercentage}% match</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>{request.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Euro className="h-4 w-4 text-muted-foreground" />
                          <span>{request.budget}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Home className="h-4 w-4 text-muted-foreground" />
                          <span>{request.size}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Bed className="h-4 w-4 text-muted-foreground" />
                          <span>{request.rooms} • {request.bathrooms} bagni</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {request.features.map(feature => (
                          <Badge key={feature} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      
                      <p className="text-sm text-muted-foreground">{request.timeAgo}</p>
                    </div>
                    
                    <div className="flex flex-col space-y-2 ml-4">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => setSelectedRequest(request)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Dettagli
                      </Button>
                      <Button 
                        size="sm" 
                        className="btn-primary"
                        onClick={() => handleSendProposal(request.id)}
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Invia Proposta
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="proposals" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Le Tue Proposte</h3>
            <Badge className="bg-accent/10 text-accent">
              {sentProposals.length} totali
            </Badge>
          </div>
          
          <div className="grid gap-4">
            {sentProposals.map(proposal => (
              <Card key={proposal.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center space-x-3">
                        <Home className="h-5 w-5 text-primary" />
                        <h4 className="font-semibold">{proposal.buyerRequest}</h4>
                        {getStatusBadge(proposal.status)}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>{proposal.propertyAddress}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Euro className="h-4 w-4 text-muted-foreground" />
                          <span>{proposal.price}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Eye className="h-4 w-4 text-muted-foreground" />
                          <span>{proposal.views} visualizzazioni</span>
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground">Inviata {proposal.sentDate}</p>
                    </div>
                    
                    <div className="flex flex-col space-y-2 ml-4">
                      <Button size="sm" variant="outline">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Messaggio
                      </Button>
                      {proposal.status === 'pending' && (
                        <Button size="sm" variant="outline">
                          <Clock className="h-4 w-4 mr-2" />
                          Modifica
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Modal Dettagli Richiesta (semplificato) */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl">
            <CardHeader>
              <CardTitle>Dettagli Richiesta #{selectedRequest.id}</CardTitle>
              <CardDescription>
                Informazioni complete sulla richiesta dell'acquirente
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="font-semibold">Tipo immobile:</Label>
                  <p>{selectedRequest.type}</p>
                </div>
                <div>
                  <Label className="font-semibold">Località:</Label>
                  <p>{selectedRequest.location}</p>
                </div>
                <div>
                  <Label className="font-semibold">Budget:</Label>
                  <p>€{selectedRequest.budget}</p>
                </div>
                <div>
                  <Label className="font-semibold">Superficie:</Label>
                  <p>{selectedRequest.size}</p>
                </div>
              </div>
              
              <div>
                <Label className="font-semibold">Caratteristiche richieste:</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedRequest.features.map(feature => (
                    <Badge key={feature} variant="outline">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setSelectedRequest(null)}>
                  Chiudi
                </Button>
                <Button 
                  className="btn-primary"
                  onClick={() => {
                    handleSendProposal(selectedRequest.id)
                    setSelectedRequest(null)
                  }}
                >
                  Invia Proposta
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

export default SellerDashboard

