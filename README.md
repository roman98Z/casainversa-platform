# CasaInversa - Piattaforma Immobiliare Inversa

CasaInversa è una piattaforma innovativa che rivoluziona il modo di cercare casa. Invece di scorrere migliaia di annunci, gli acquirenti pubblicano le loro richieste e i venditori li contattano con proposte mirate.

## Struttura del Progetto

```
casainversa-complete/
├── frontend/          # Applicazione React frontend
├── backend/           # API Flask backend
└── README.md         # Questo file
```

## Frontend

Il frontend è sviluppato con:
- React 19
- Vite
- Tailwind CSS
- shadcn/ui components
- Lucide React icons

### Avvio del Frontend

```bash
cd frontend
pnpm install
pnpm run dev
```

### Build per Produzione

```bash
cd frontend
pnpm run build
```

## Backend

Il backend è sviluppato con:
- Python 3.11
- Flask
- Flask-CORS

### Avvio del Backend

```bash
cd backend
pip install Flask Flask-CORS
python main.py
```

Il server sarà disponibile su `http://localhost:5000`

## Funzionalità Implementate

### Frontend
- ✅ Sezione Hero con proposta di valore
- ✅ Demo interattiva del processo
- ✅ Modulo multi-step per richieste acquirenti
- ✅ Dashboard mockup per venditori
- ✅ Sezioni informative (Come Funziona, Testimonianze)
- ✅ Design responsive e moderno

### Backend
- ✅ API REST per creazione richieste (`POST /api/v1/requests`)
- ✅ API per recupero richieste (`GET /api/v1/requests`)
- ✅ Validazione dati di input
- ✅ CORS abilitato per integrazione frontend
- ✅ Database simulato in memoria

## Demo Live

- **Frontend**: https://branch-5-9093c502f549b255c9cad86cd4412133d08eb8bf.web.app
- **Backend**: https://5000-i5ciaanvxhobp54h6pfhj-6e2bf67e.manus.computer

## Prossimi Sviluppi

Come descritto nel "Piano di Sviluppo Backend e Database", le prossime fasi includeranno:

1. **Database Persistente**: Migrazione da database in memoria a PostgreSQL
2. **Autenticazione**: Sistema di login/registrazione con JWT
3. **Motore di Matching**: Algoritmi intelligenti per abbinare acquirenti e venditori
4. **Sistema di Notifiche**: Email e notifiche push
5. **Dashboard Venditori**: Interfaccia completa per gestire proposte
6. **Sistema di Messaggistica**: Chat tra acquirenti e venditori
7. **Gestione Immagini**: Upload e gestione foto immobili
8. **Sicurezza Avanzata**: Implementazione completa delle misure di sicurezza OWASP

## Tecnologie Future

- **Backend**: Migrazione a FastAPI per performance superiori
- **Database**: PostgreSQL con SQLAlchemy ORM
- **Autenticazione**: JWT con refresh tokens
- **Deployment**: Docker containers con orchestrazione Kubernetes
- **Monitoring**: Prometheus + Grafana
- **CI/CD**: GitHub Actions per deployment automatico

## Licenza

Questo progetto è proprietario di CasaInversa.

## Contatti

Per informazioni sul progetto, contattare il team di sviluppo.

