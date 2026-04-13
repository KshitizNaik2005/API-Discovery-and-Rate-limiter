# from flask import Flask, request, jsonify
# import pickle

# app = Flask(__name__)

# model = pickle.load(open("intent_model.pkl", "rb"))
# vectorizer = pickle.load(open("vectorizer.pkl", "rb"))

# @app.route("/predict-intent", methods=["POST"])
# def predict():

#     text = request.json["text"]

#     vector = vectorizer.transform([text])
#     prediction = model.predict(vector)[0]

#     return jsonify({
#         "intent": prediction
#     })

# if __name__ == "__main__":
#     app.run(port=5001)

from flask import Flask, request, jsonify
import joblib

app = Flask(__name__)

model = joblib.load("intent_model.pkl")
vectorizer = joblib.load("vectorizer.pkl")


@app.route("/predict-intent", methods=["POST"])
def predict():

    data = request.json

    text = data.get("text") or data.get("query")

    if not text:
        return jsonify({
            "error": "No text or query provided"
        }), 400

    X = vectorizer.transform([text])

    prediction = model.predict(X)[0]

    return jsonify({
        "intent": prediction
    })


if __name__ == "__main__":
    app.run(port=5001)