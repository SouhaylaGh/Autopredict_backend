import joblib

model = joblib.load("model/modele_prix.pkl")
print("✅ Modèle chargé avec succès :", type(model))

label_brand = joblib.load("model/label_brand.pkl")
print("✅ Label brand chargé :", label_brand.classes_[:5])

label_model = joblib.load("model/label_model.pkl")
print("✅ Label model chargé :", label_model.classes_[:5])
