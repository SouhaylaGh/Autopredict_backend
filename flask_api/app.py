from flask import Flask, request, jsonify
import joblib
import pandas as pd

import warnings
warnings.filterwarnings("ignore", category=UserWarning, module="sklearn")


# Initialisation de Flask
app = Flask(__name__)

# Chargement du modèle et des encodeurs
model = joblib.load("./model/modele_prix.pkl")
label_brand = joblib.load("./model/label_brand.pkl")
label_model = joblib.load("./model/label_model.pkl")

@app.route('/')
def home():
    return "Bienvenue sur l'API Flask de prédiction !"

fiscal_power_median = 8.0  # Par exemple, ou calcule df['Fiscal Power'].median()

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        marque = str(data.get("marque", "")).strip()
        modele = str(data.get("modele", "")).strip()
        annee = int(data.get("annee", 0))
        kilometrage = float(data.get("kilometrage", 0))
        projection_annees = int(data.get("projection_annees", 0))

        # Vérification de la marque
        if marque in label_brand.classes_:
            marque_enc = label_brand.transform([marque])[0]
        else:
            print(f"Marque inconnue ({marque}), valeur par défaut appliquée.")
            marque_enc = -1

        # Vérification du modèle
        if modele in label_model.classes_:
            modele_enc = label_model.transform([modele])[0]
        else:
            print(f"Modèle inconnu ({modele}), valeur par défaut appliquée.")
            modele_enc = -1

        # Calcul kilométrage projeté
        kilometrage_projete = kilometrage + (projection_annees * 10000)

        # Préparation des données d’entrée
        entree = pd.DataFrame([{
            'Brand': marque_enc,
            'Model': modele_enc,
            'Year': annee,
            'Mileage': kilometrage_projete,
            'Fiscal Power': fiscal_power_median
        }])

        # Prédiction
        prediction = model.predict(entree)[0]
        return jsonify({
            "prix_estime": round(float(prediction), 2),
            "monnaie": "DH"
        })

    except Exception as e:
        return jsonify({"erreur": str(e)}), 400


if __name__ == "__main__":
    app.run(port=5001, debug=True)
