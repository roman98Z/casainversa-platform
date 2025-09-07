import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from dotenv import load_dotenv
from datetime import datetime

# Carica le variabili d'ambiente dal file .env
load_dotenv()

app = Flask(__name__)
CORS(app)  # Abilita CORS per permettere richieste dal frontend

# Configurazione del database
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)
migrate = Migrate(app, db)

# Modello per le richieste
class PropertyRequest(db.Model):
    __tablename__ = 'property_requests'
    
    id = db.Column(db.Integer, primary_key=True)
    property_type = db.Column(db.String(100), nullable=False)
    location = db.Column(db.String(200), nullable=False)
    budget_range = db.Column(db.String(100), nullable=False)
    size_range = db.Column(db.String(100), nullable=False)
    rooms = db.Column(db.Integer, nullable=False)
    bathrooms = db.Column(db.Integer, nullable=False)
    features = db.Column(db.Text)
    notes = db.Column(db.Text)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(20))
    status = db.Column(db.String(50), default='received')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'propertyType': self.property_type,
            'location': self.location,
            'budgetRange': self.budget_range,
            'sizeRange': self.size_range,
            'rooms': self.rooms,
            'bathrooms': self.bathrooms,
            'features': self.features,
            'notes': self.notes,
            'name': self.name,
            'email': self.email,
            'phone': self.phone,
            'status': self.status,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

@app.route("/api/v1/requests", methods=["POST"])
def create_request():
    try:
        data = request.json
        
        # Validazione di base
        required_fields = ["propertyType", "location", "budgetRange", "sizeRange", "rooms", "bathrooms", "features", "notes", "name", "email"]
        for field in required_fields:
            if field not in data:
                return jsonify({"error": f"Missing field: {field}"}), 400

        # Crea una nuova richiesta
        new_request = PropertyRequest(
            property_type=data["propertyType"],
            location=data["location"],
            budget_range=data["budgetRange"],
            size_range=data["sizeRange"],
            rooms=data["rooms"],
            bathrooms=data["bathrooms"],
            features=data["features"],
            notes=data["notes"],
            name=data["name"],
            email=data["email"],
            phone=data.get("phone", None)
        )
        
        # Salva nel database
        db.session.add(new_request)
        db.session.commit()

        print(f"Nuova richiesta salvata nel database: ID {new_request.id}")
        
        return jsonify({
            "message": "Richiesta creata con successo", 
            "request_id": new_request.id
        }), 201
        
    except Exception as e:
        db.session.rollback()
        print(f"Errore durante la creazione della richiesta: {str(e)}")
        return jsonify({"error": "Errore interno del server"}), 500

@app.route("/api/v1/requests", methods=["GET"])
def get_requests():
    try:
        requests = PropertyRequest.query.order_by(PropertyRequest.created_at.desc()).all()
        return jsonify([req.to_dict() for req in requests]), 200
    except Exception as e:
        print(f"Errore durante il recupero delle richieste: {str(e)}")
        return jsonify({"error": "Errore interno del server"}), 500

@app.route("/api/v1/health", methods=["GET"])
def health_check():
    return jsonify({"status": "healthy", "database": "connected"}), 200

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)

