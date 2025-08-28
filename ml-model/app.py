# from flask import Flask, request, jsonify
# from flask_cors import CORS
# import joblib
# import pandas as pd

# app = Flask(__name__)
# # CORS(app, resources={r"/predict": {"origins": "*"}})
# CORS(app)
# # Load model and encoders
# model = joblib.load("xgboost_model.pkl")
# label_encoders = joblib.load("label_encoders.pkl")

# @app.route("/predict", methods=["POST", "OPTIONS"])  # <-- Explicitly support OPTIONS
# def predict():
#     if request.method == "OPTIONS":
#         return jsonify({}), 200

#     input_data = request.json
#     df = pd.DataFrame([input_data])

#     categorical_cols = ['person_home_ownership', 'loan_intent', 'loan_grade', 'cb_person_default_on_file']
#     for col in categorical_cols:
#         df[col] = label_encoders[col].transform(df[col])

#     prediction = model.predict(df)[0]
#     prob = model.predict_proba(df)[0][1]

#     return jsonify({
#         "prediction": int(prediction),
#         "risk_score": round(prob, 4),
#         "verdict": "Likely to repay" if prediction == 0 else "Likely to default"
#     })

# if __name__ == "__main__":
#     app.run(port=5050, debug=True)


from flask import Flask, request, jsonify, make_response
from flask_cors import CORS
import joblib
import pandas as pd

app = Flask(__name__)
CORS(app)

# Load model and label encoders
model = joblib.load("xgboost_model.pkl")
label_encoders = joblib.load("label_encoders.pkl")

expected_columns = [
    'person_age',
    'person_income',
    'person_home_ownership',
    'person_emp_length',
    'loan_intent',
    'loan_grade',
    'loan_amnt',
    'loan_int_rate',
    'loan_percent_income',
    'cb_person_default_on_file',
    'cb_person_cred_hist_length'
]

@app.route("/predict", methods=["POST", "OPTIONS"])
def predict():
    # CORS preflight handler
    if request.method == "OPTIONS":
        response = make_response()
        response.headers["Access-Control-Allow-Origin"] = "*"
        response.headers["Access-Control-Allow-Methods"] = "POST, OPTIONS"
        response.headers["Access-Control-Allow-Headers"] = "Content-Type"
        return response

    try:
        input_data = request.get_json()
        df = pd.DataFrame([input_data])

        # Apply label encoders to categorical columns
        categorical_cols = label_encoders.keys()
        for col in categorical_cols:
            if col in df.columns:
                df[col] = df[col].apply(lambda x: label_encoders[col].transform([x])[0])

            # df[col] = df[col].apply(lambda x: label_encoders[col].transform([x])[0])
            # df[col] = label_encoders[col].transform(df[col])

        df = df[expected_columns]  # Enforce column order

        prediction = int(model.predict(df)[0])
        prob = float(model.predict_proba(df)[0][1])

        return jsonify({
            "prediction": int(prediction),
            "risk_score": round(prob, 4),
            "verdict": "Likely to repay" if prediction == 0 else "Likely to default"
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(port=5050, debug=True)



# app.py
# from flask import Flask, request, jsonify
# from flask_cors import CORS

# app = Flask(__name__)
# CORS(app)  # Automatically handles CORS for all routes

# @app.route("/test", methods=["POST"])
# def test():
#     data = request.get_json()
#     print("Received data:", data)
#     return jsonify({"message": "CORS is working", "data_received": data}), 200

# if __name__ == "__main__":
#     app.run(debug=True, port=5050)