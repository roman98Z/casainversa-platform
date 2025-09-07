import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  Home, 
  Search, 
  Users, 
  MessageCircle, 
  CheckCircle, 
  ArrowRight, 
  Mail, 
  Phone, 
  MapPin,
  Zap,
  Target,
  Clock,
  Play
} from 'lucide-react'
import './App.css'

// Import dei nuovi componenti
import BuyerRequestForm from './components/BuyerRequestForm.jsx'
import SellerDashboard from './components/SellerDashboard.jsx'
import InteractiveDemo from './components/InteractiveDemo.jsx'
import Testimonials from './components/Testimonials.jsx'

// Import delle immagini
import heroImage from './assets/Rx8ARQ15FJgz.jpg'
import problemImage from './assets/ooMUv66NuDtC.jpg'
import solutionImage from './assets/qkWnLAp6FZPm.png'
import architectureImage from './assets/architettura_diagram.png'
import flowImage from './assets/flusso_utente_diagram.png'

function App() {
  const [activeTab, setActiveTab] = useState('buyer')
  const [showDemo, setShowDemo] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="navbar-glass fixed top-0 w-full z-50">
        <div className="container-max">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Home className="h-8 w-8 house-icon" />
              <span className="text-2xl font-bold text-gradient">CasaInversa</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-foreground hover:text-primary transition-colors">Home</a>
              <a href="#demo" className="text-foreground hover:text-primary transition-colors">Demo</a>
              <a href="#richiesta" className="text-foreground hover:text-primary transition-colors">Pubblica Richiesta</a>
              <a href="#come-funziona" className="text-foreground hover:text-primary transition-colors">Come Funziona</a>
              <a href="#testimonianze" className="text-foreground hover:text-primary transition-colors">Testimonianze</a>
              <a href="#contatti" className="text-foreground hover:text-primary transition-colors">Contatti</a>
            </div>
            <Button className="btn-primary">Inizia Ora</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section Aggiornata */}
      <section id="home" className="hero-section section-padding pt-24">
        <div className="container-max">
          {/* Banner con Tagline e 3 Punti Chiave */}
          <div className="text-center space-y-6 mb-16">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="text-gradient">CasaInversa</span>
              </h1>
              <p className="text-2xl lg:text-3xl font-semibold text-foreground">
                Pubblica cosa cerchi e lascia che siano i venditori a proporti le soluzioni
              </p>
            </div>
            
            {/* 3 Punti Chiave */}
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="flex items-center space-x-3 p-4 bg-white/80 rounded-xl shadow-sm">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-foreground">Efficienza</h3>
                  <p className="text-sm text-muted-foreground">Trova casa senza stress</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-4 bg-white/80 rounded-xl shadow-sm">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <Target className="h-6 w-6 text-accent" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-foreground">Matching Smart</h3>
                  <p className="text-sm text-muted-foreground">Proposte mirate e pertinenti</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-4 bg-white/80 rounded-xl shadow-sm">
                <div className="w-12 h-12 bg-chart-4/10 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-chart-4" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-foreground">Risparmio di Tempo</h3>
                  <p className="text-sm text-muted-foreground">Niente ricerche infinite</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="btn-primary text-lg px-8 py-4">
                Pubblica la Tua Richiesta <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg px-8 py-4"
                onClick={() => setShowDemo(true)}
              >
                <Play className="mr-2 h-5 w-5" />
                Guarda la Demo
              </Button>
            </div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src={heroImage} 
                alt="Casa dei sogni" 
                className="rounded-2xl shadow-2xl hover-lift"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Il Futuro della Ricerca Immobiliare</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Basta perdere tempo a scorrere migliaia di annunci. Con CasaInversa, 
                descrivi una volta quello che cerchi e lascia che i venditori qualificati 
                ti contattino con proposte perfette per te.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>Gratuito per gli acquirenti</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>Prime proposte entro 24 ore</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>Controllo completo della privacy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Interattiva */}
      <section id="demo" className="section-padding bg-muted/30">
        <div className="container-max">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl font-bold">Guarda Come Funziona</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Una demo interattiva del processo completo: dal momento in cui pubblichi la tua richiesta 
              fino a quando ricevi le proposte perfette
            </p>
          </div>
          <InteractiveDemo />
        </div>
      </section>

      {/* Sezioni Chiave Immediate */}
      <section id="richiesta" className="section-padding">
        <div className="container-max">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl font-bold">Inizia Subito la Tua Ricerca</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Scegli la tua esperienza: pubblica una richiesta come acquirente o esplora 
              la dashboard del venditore
            </p>
          </div>
          
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-8">
              <TabsTrigger value="buyer" className="flex items-center space-x-2">
                <Users className="h-4 w-4" />
                <span>Sono un Acquirente</span>
              </TabsTrigger>
              <TabsTrigger value="seller" className="flex items-center space-x-2">
                <Home className="h-4 w-4" />
                <span>Sono un Venditore</span>
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="buyer" className="space-y-8">
              <div className="text-center space-y-4 mb-8">
                <h3 className="text-2xl font-bold">Pubblica la Tua Richiesta</h3>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Compila il modulo con le tue preferenze e lascia che i venditori ti trovino 
                  con proposte mirate
                </p>
              </div>
              <BuyerRequestForm />
            </TabsContent>
            
            <TabsContent value="seller" className="space-y-8">
              <div className="text-center space-y-4 mb-8">
                <h3 className="text-2xl font-bold">Dashboard Venditore</h3>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Esplora come i venditori visualizzano le richieste degli acquirenti e gestiscono 
                  le loro proposte
                </p>
              </div>
              <SellerDashboard />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Ricevi Proposte - Mockup */}
      <section className="section-padding bg-muted/30">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold">Ricevi Proposte Mirate</h2>
              <p className="text-lg text-muted-foreground">
                Una volta pubblicata la tua richiesta, i venditori che hanno immobili corrispondenti 
                ti contatteranno direttamente con proposte personalizzate.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <MessageCircle className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Notifiche in tempo reale</h4>
                    <p className="text-muted-foreground">Ricevi avvisi immediati quando arrivano nuove proposte</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="h-4 w-4 text-accent-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Controllo totale</h4>
                    <p className="text-muted-foreground">Decidi tu con chi condividere i tuoi contatti</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-chart-4 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Target className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Proposte qualificate</h4>
                    <p className="text-muted-foreground">Solo immobili che corrispondono realmente alle tue esigenze</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              {/* Mockup Notifiche */}
              <Card className="feature-card">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Home className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">Nuova Proposta!</h4>
                        <Badge className="bg-green-100 text-green-800">Appena arrivata</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        Appartamento 85mq in Via Brera, Milano - €350.000
                      </p>
                      <div className="flex space-x-2">
                        <Button size="sm" className="btn-primary">Visualizza</Button>
                        <Button size="sm" variant="outline">Dettagli</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="feature-card">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Home className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">Villa con Giardino</h4>
                        <Badge className="bg-blue-100 text-blue-800">2 ore fa</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        Villa 150mq con giardino, Roma Nord - €580.000
                      </p>
                      <div className="flex space-x-2">
                        <Button size="sm" className="btn-primary">Visualizza</Button>
                        <Button size="sm" variant="outline">Dettagli</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Come Funziona - Versione Compatta */}
      <section id="come-funziona" className="section-padding">
        <div className="container-max">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl font-bold">Lavoriamo per Te</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Il nostro sistema di matching intelligente connette automaticamente acquirenti e venditori
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src={architectureImage} 
                alt="Sistema di matching" 
                className="rounded-2xl shadow-xl hover-lift"
              />
            </div>
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="step-number">1</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Algoritmo di Matching Avanzato</h3>
                    <p className="text-muted-foreground">
                      Il nostro AI analizza le tue preferenze e le confronta con migliaia di immobili 
                      disponibili in tempo reale.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="step-number">2</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Notifiche Intelligenti</h3>
                    <p className="text-muted-foreground">
                      I venditori ricevono notifiche solo per acquirenti che corrispondono 
                      perfettamente ai loro immobili.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="step-number">3</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Connessione Diretta</h3>
                    <p className="text-muted-foreground">
                      Facilitiamo la comunicazione diretta tra le parti interessate, 
                      eliminando intermediari inutili.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonianze e Social Proof */}
      <section id="testimonianze" className="section-padding bg-muted/30">
        <div className="container-max">
          <Testimonials />
        </div>
      </section>

      {/* FAQ Compatta */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl font-bold">Domande Frequenti</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="feature-card">
              <CardHeader>
                <CardTitle className="text-lg">È davvero gratuito per gli acquirenti?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Sì, completamente gratuito. Gli acquirenti non pagano mai nulla per utilizzare CasaInversa.
                </p>
              </CardContent>
            </Card>
            
            <Card className="feature-card">
              <CardHeader>
                <CardTitle className="text-lg">Quanto tempo ci vuole per ricevere proposte?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  In media, le prime proposte arrivano entro 24 ore dalla pubblicazione della richiesta.
                </p>
              </CardContent>
            </Card>
            
            <Card className="feature-card">
              <CardHeader>
                <CardTitle className="text-lg">Come viene garantita la mia privacy?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  I tuoi dati rimangono anonimi fino a quando non decidi di condividerli con un venditore specifico.
                </p>
              </CardContent>
            </Card>
            
            <Card className="feature-card">
              <CardHeader>
                <CardTitle className="text-lg">Posso modificare la mia richiesta?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Certamente! Puoi aggiornare le tue preferenze in qualsiasi momento per affinare la ricerca.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contatti */}
      <section id="contatti" className="section-padding bg-muted/30">
        <div className="container-max">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl font-bold">Inizia Oggi Stesso</h2>
            <p className="text-xl text-muted-foreground">
              Hai domande? Siamo qui per aiutarti a trovare la casa perfetta
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <Mail className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Email</h4>
                    <p className="text-muted-foreground">info@casainversa.it</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                    <Phone className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Telefono</h4>
                    <p className="text-muted-foreground">+39 123 456 7890</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-chart-4 rounded-full flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Sede</h4>
                    <p className="text-muted-foreground">Milano, Italia</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-primary/5 p-6 rounded-xl">
                <h4 className="font-bold mb-3">Pronto per iniziare?</h4>
                <p className="text-muted-foreground mb-4">
                  Unisciti a migliaia di persone che hanno già trovato casa con CasaInversa
                </p>
                <Button className="btn-primary w-full">
                  Pubblica la Tua Richiesta Ora
                </Button>
              </div>
            </div>
            
            <Card className="feature-card">
              <CardHeader>
                <CardTitle>Invia un Messaggio</CardTitle>
                <CardDescription>
                  Compila il form e ti ricontatteremo al più presto
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="Nome" />
                  <Input placeholder="Cognome" />
                </div>
                <Input type="email" placeholder="Email" />
                <Textarea placeholder="Il tuo messaggio..." rows={4} />
                <Button className="btn-primary w-full">
                  Invia Messaggio <MessageCircle className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background section-padding">
        <div className="container-max">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Home className="h-6 w-6" />
                <span className="text-xl font-bold">CasaInversa</span>
              </div>
              <p className="text-sm opacity-80">
                La piattaforma immobiliare che rivoluziona il modo di cercare casa.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Prodotto</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#demo" className="hover:opacity-100 transition-opacity">Demo Interattiva</a></li>
                <li><a href="#richiesta" className="hover:opacity-100 transition-opacity">Pubblica Richiesta</a></li>
                <li><a href="#come-funziona" className="hover:opacity-100 transition-opacity">Come Funziona</a></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Azienda</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Chi Siamo</a></li>
                <li><a href="#testimonianze" className="hover:opacity-100 transition-opacity">Testimonianze</a></li>
                <li><a href="#contatti" className="hover:opacity-100 transition-opacity">Contatti</a></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Legale</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Termini di Servizio</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-background/20 mt-12 pt-8 text-center">
            <p className="text-sm opacity-60">
              © 2024 CasaInversa. Tutti i diritti riservati.
            </p>
          </div>
        </div>
      </footer>

      {/* Modal Demo */}
      {showDemo && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-background rounded-2xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Demo Interattiva</h3>
              <Button variant="outline" onClick={() => setShowDemo(false)}>
                Chiudi
              </Button>
            </div>
            <InteractiveDemo />
          </div>
        </div>
      )}
    </div>
  )
}

export default App

