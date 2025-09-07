[# CasaInversa - Piattaforma Immobiliare Inversa

CasaInversa è una piattaforma innovativa che rivoluziona il modo di cercare casa. Invece di scorrere migliaia di annunci, gli acquirenti pubblicano le loro richieste e i venditori li contattano con proposte mirate.

## Struttura del Progetto

```
casainversa-complete/
├── frontend/          # Applicazione React frontend
├── backend/           # API Flask backend
└── README.md         # Questo file
```

## Istruzioni per Avviare CasaInversa Localmente (con Database PostgreSQL)

Queste istruzioni ti guideranno nell'avvio del frontend e del backend della piattaforma CasaInversa sul tuo computer, connettendo il backend a un database PostgreSQL persistente. In questo modo, la funzionalità "Pubblica la Tua Richiesta Ora" salverà i dati correttamente.

### Prerequisiti

Assicurati di avere installato sul tuo sistema:

- **Git**: Per clonare il repository.
- - **Python 3.9+**: Per il backend Flask.
  - - **Node.js (LTS) e pnpm**: Per il frontend React.
    - - **PostgreSQL**: Il server di database.
     
      - ### Passaggio 1: Clona il Repository GitHub
     
      - Apri il tuo terminale e clona il repository del progetto:
     
      - ```bash
        git clone https://github.com/roman98Z/casainversa-platform.git
        cd casainversa-platform
        ```

        ### Passaggio 2: Configura e Avvia il Database PostgreSQL

        #### Crea Utente e Database PostgreSQL:

        Apri una shell di PostgreSQL (ad esempio, `psql -U postgres`) e crea un utente e un database dedicati per CasaInversa. Se non hai un utente postgres o non sai come accedere, consulta la documentazione di PostgreSQL per la tua installazione.

        ```sql
        CREATE USER casainversa_user WITH PASSWORD 'casainversa_password';
        CREATE DATABASE casainversa_db OWNER casainversa_user;
        \q
        ```

        *(Nota: `casainversa_password` è una password di esempio. In un ambiente di produzione, usa una password forte e gestiscila in modo sicuro.)*

        #### Configura le Variabili d'Ambiente per il Backend:

        Naviga nella directory del backend:

        ```bash
        cd backend
        ```

        Crea un file `.env` nella directory backend e aggiungi le seguenti variabili d'ambiente. Queste verranno lette dal backend per connettersi al database.

        ```env
        DATABASE_URL=postgresql://casainversa_user:casainversa_password@localhost/casainversa_db
        JWT_SECRET_KEY=il_tuo_segreto_jwt_super_sicuro
        ```

        *(Nota: Sostituisci `il_tuo_segreto_jwt_super_sicuro` con una stringa casuale e complessa. Puoi generarla con `python -c 'import os; print(os.urandom(24).hex())'`)*

        #### Installa le Dipendenze del Backend e Applica le Migrazioni:

        ```bash
        python3 -m venv venv
        source venv/bin/activate
        pip install -r requirements.txt

        export FLASK_APP=src.main
        flask db upgrade
        ```

        Questo comando creerà le tabelle nel tuo database PostgreSQL.

        #### Avvia il Server Backend:

        ```bash
        flask run --host 0.0.0.0 --port 5000
        ```

        Il backend sarà accessibile all'indirizzo `http://localhost:5000`.

        ### Passaggio 3: Configura e Avvia il Frontend

        #### Naviga nella Directory del Frontend:

        ```bash
        cd ../frontend
        ```

        #### Installa le Dipendenze del Frontend:

        ```bash
        pnpm install
        ```

        #### Configura le Variabili d'Ambiente per il Frontend:

        Crea un file `.env` nella directory frontend e aggiungi la seguente variabile d'ambiente. Questa indicherà al frontend dove trovare il backend.

        ```env
        VITE_API_BASE_URL=http://localhost:5000/api/v1
        ```

        #### Avvia il Server Frontend:

        ```bash
        pnpm dev
        ```

        Il frontend sarà accessibile all'indirizzo `http://localhost:5173` (o una porta simile).

        ## Frontend

        Il frontend è sviluppato con:

        - React 19
        - - Vite
          - - Tailwind CSS
            - - shadcn/ui components
              - - Lucide React icons
               
                - ### Avvio del Frontend (Metodo Alternativo)
               
                - ```bash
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
                  - - Flask
                    - - Flask-CORS
                     
                      - ### Avvio del Backend (Metodo Alternativo)
                     
                      - ```bash
                        cd backend
                        pip install Flask Flask-CORS
                        python main.py
                        ```

                        Il server sarà disponibile su `http://localhost:5000`

                        ## Funzionalità Implementate

                        ### Frontend

                        - ✅ Sezione Hero con proposta di valore
                        - - ✅ Demo interattiva del processo
                          - - ✅ Modulo multi-step per richieste acquirenti
                            - - ✅ Dashboard mockup per venditori
                              - - ✅ Sezioni informative (Come Funziona, Testimonianze)
                                - - ✅ Design responsive e moderno
                                 
                                  - ### Backend
                                 
                                  - - ✅ API REST per creazione richieste (`POST /api/v1/requests`)
                                    - - ✅ API per recupero richieste (`GET /api/v1/requests`)
                                      - - ✅ Validazione dati di input
                                        - - ✅ CORS abilitato per integrazione frontend
                                          - - ✅ Database simulato in memoria
                                           
                                            - ## Demo Live
                                           
                                            - - **Frontend**: https://branch-5-9093c502f549b255c9cad86cd4412133d08eb8bf.web.app
                                              - - **Backend**: https://5000-i5ciaanvxhobp54h6pfhj-6e2bf67e.manus.computer
                                               
                                                - ## Prossimi Sviluppi
                                               
                                                - Come descritto nel "Piano di Sviluppo Backend e Database", le prossime fasi includeranno:
                                               
                                                - 1. **Database Persistente**: Migrazione da database in memoria a PostgreSQL
                                                  2. 2. **Autenticazione**: Sistema di login/registrazione con JWT
                                                     3. 3. **Motore di Matching**: Algoritmi intelligenti per abbinare acquirenti e venditori
                                                        4. 4. **Sistema di Notifiche**: Email e notifiche push
                                                           5. 5. **Dashboard Venditori**: Interfaccia completa per gestire proposte
                                                              6. 6. **Sistema di Messaggistica**: Chat tra acquirenti e venditori
                                                                 7. 7. **Gestione Immagini**: Upload e gestione foto immobili
                                                                    8. 8. **Sicurezza Avanzata**: Implementazione completa delle misure di sicurezza OWASP
                                                                      
                                                                       9. ## Tecnologie Future
                                                                      
                                                                       10. - **Backend**: Migrazione a FastAPI per performance superiori
                                                                           - - **Database**: PostgreSQL con SQLAlchemy ORM
                                                                             - - **Autenticazione**: JWT con refresh tokens
                                                                               - - **Deployment**: Doc](er containers con orchestrazione Kubernetes
                                                                                 - - **Monitoring**: Prometheus + Grafana
                                                                                   - - **CI/CD**: GitHub Actions per deployment automatico
                                                                                     -
                                                                                     - ## Conclusione
                                                                                     -
                                                                                     - Seguendo questi passaggi, dovresti avere la piattaforma CasaInversa completamente funzionante sul tuo computer, con la funzionalità "Pubblica la Tua Richiesta Ora" che salva i dati nel database PostgreSQL. Se incontri difficoltà, fammelo sapere!
                                                                                     -
                                                                                     - ## Licenza
                                                                                     -
                                                                                     - Questo progetto è proprietario di CasaInversa.
                                                                                     -
                                                                                     - ## Contatti
                                                                                     -
                                                                                     - Per informazioni sul progetto, contattare il team di sviluppo.)
