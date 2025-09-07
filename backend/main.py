
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app) # Abilita CORS per permettere richieste dal frontend

# Lista per simulare un database di richieste
requests_db = []
next_request_id = 1

@app.route("/api/v1/requests", methods=["POST"])
def create_request():
    global next_request_id
    data = request.json
    
    # Validazione di base (può essere estesa)
    required_fields = ["propertyType", "location", "budgetRange", "sizeRange", "rooms", "bathrooms", "features", "notes", "name", "email"]
    for field in required_fields:
        if field not in data:
            return jsonify({"error": f"Missing field: {field}"}), 400

    # Aggiungi la richiesta al "database" simulato
    request_entry = {
        "id": next_request_id,
        "propertyType": data["propertyType"],
        "location": data["location"],
        "budgetRange": data["budgetRange"],
        "sizeRange": data["sizeRange"],
        "rooms": data["rooms"],
        "bathrooms": data["bathrooms"],
        "features": data["features"],
        "notes": data["notes"],
        "name": data["name"],
        "email": data["email"],
        "phone": data.get("phone", None), # Il telefono è opzionale
        "status": "received"
    }
    requests_db.append(request_entry)
    next_request_id += 1

    print(f"Nuova richiesta ricevuta: {request_entry}")
    
    return jsonify({"message": "Richiesta creata con successo", "request_id": request_entry["id"]}), 201

@app.route("/api/v1/requests", methods=["GET"])
def get_requests():
    return jsonify(requests_db), 200

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)


