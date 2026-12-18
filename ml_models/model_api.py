"""
UMBILICA ML Model API Server
Exposes all trained models through REST API
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import pickle
import numpy as np
import pandas as pd
import warnings
warnings.filterwarnings('ignore')

app = Flask(__name__)
CORS(app)

# Load models
models = {}
scalers = {}
model_dir = 'models'

def load_models():
    """Load all trained models"""
    if not os.path.exists(model_dir):
        return False
    
    model_files = {
        'maternal_risk': 'Maternal_Risk_Prediction',
        'fetal_health': 'Fetal_Health_Classification',
        'gdm': 'Gestational_Diabetes_Prediction',
        'preeclampsia': 'Preeclampsia_Prediction',
        'anemia': 'Maternal_Anemia_Risk',
        'fetal_growth': 'Fetal_Growth_Status',
        'neonatal_health': 'Neonatal_Health_Risk_Assessment',
        'jaundice': 'Neonatal_Jaundice_Risk',
        'sepsis': 'Neonatal_Sepsis_Risk',
        'baby_growth': 'Baby_Growth_Assessment',
    }
    
    for model_key, model_name in model_files.items():
        try:
            model_path = os.path.join(model_dir, f"{model_name}.pkl")
            scaler_path = os.path.join(model_dir, f"{model_name}_scaler.pkl")
            
            if os.path.exists(model_path) and os.path.exists(scaler_path):
                with open(model_path, 'rb') as f:
                    models[model_key] = pickle.load(f)
                with open(scaler_path, 'rb') as f:
                    scalers[model_key] = pickle.load(f)
        except Exception as e:
            print(f"Error loading {model_key}: {str(e)}")
    
    return len(models) > 0


# Load models on startup
models_loaded = load_models()


@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'models_loaded': len(models),
        'timestamp': pd.Timestamp.now().isoformat()
    })


@app.route('/api/models', methods=['GET'])
def get_models_list():
    """Get list of available models"""
    return jsonify({
        'models': list(models.keys()),
        'count': len(models)
    })


@app.route('/api/predict/maternal-risk', methods=['POST'])
def predict_maternal_risk():
    """Predict maternal risk"""
    try:
        if 'maternal_risk' not in models:
            return jsonify({'error': 'Model not loaded'}), 400
        
        data = request.json
        features = np.array([[
            data.get('age', 30),
            data.get('systolic_bp', 120),
            data.get('diastolic_bp', 80),
            data.get('blood_glucose', 100),
            data.get('body_temperature', 37.0),
            data.get('heart_rate', 75),
            data.get('bmi', 24)
        ]])
        
        scaler = scalers['maternal_risk']
        model = models['maternal_risk']
        
        X_scaled = scaler.transform(features)
        prediction = model.predict(X_scaled)[0]
        probability = model.predict_proba(X_scaled)[0].max()
        
        risk_map = {0: 'Low', 1: 'Medium', 2: 'High'}
        
        return jsonify({
            'prediction': risk_map.get(prediction, 'Unknown'),
            'confidence': float(probability),
            'raw_prediction': int(prediction)
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400


@app.route('/api/predict/fetal-health', methods=['POST'])
def predict_fetal_health():
    """Predict fetal health"""
    try:
        if 'fetal_health' not in models:
            return jsonify({'error': 'Model not loaded'}), 400
        
        data = request.json
        features = np.array([[
            data.get('baseline_fhr', 140),
            data.get('accelerations', 5),
            data.get('fetal_movement', 3),
            data.get('uterine_contractions', 2),
            data.get('light_decelerations', 1),
            data.get('severe_decelerations', 0),
            data.get('prolonged_decelerations', 0),
            data.get('short_term_variability', 12),
            data.get('long_term_variability', 25),
            data.get('histogram_width', 60),
            data.get('histogram_min', 60),
            data.get('histogram_max', 180),
            data.get('histogram_mean', 120),
            data.get('histogram_median', 118),
            data.get('histogram_variance', 100),
            data.get('histogram_tendency', 0)
        ]])
        
        scaler = scalers['fetal_health']
        model = models['fetal_health']
        
        X_scaled = scaler.transform(features)
        prediction = model.predict(X_scaled)[0]
        probability = model.predict_proba(X_scaled)[0].max()
        
        health_map = {0: 'Normal', 1: 'Suspect', 2: 'Pathologic'}
        
        return jsonify({
            'prediction': health_map.get(prediction, 'Unknown'),
            'confidence': float(probability),
            'raw_prediction': int(prediction)
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400


@app.route('/api/predict/gdm', methods=['POST'])
def predict_gdm():
    """Predict gestational diabetes risk"""
    try:
        if 'gdm' not in models:
            return jsonify({'error': 'Model not loaded'}), 400
        
        data = request.json
        features = np.array([[
            data.get('age', 30),
            data.get('bmi', 25),
            data.get('gestational_week', 20),
            data.get('fasting_glucose', 90),
            data.get('ogtt_1h', 130),
            data.get('ogtt_2h', 110),
            data.get('family_history_diabetes', 0),
            data.get('previous_gdm', 0),
            data.get('hba1c', 5.3)
        ]])
        
        scaler = scalers['gdm']
        model = models['gdm']
        
        X_scaled = scaler.transform(features)
        prediction = model.predict(X_scaled)[0]
        probability = model.predict_proba(X_scaled)[0].max()
        
        return jsonify({
            'gdm_risk': 'Yes' if prediction == 1 else 'No',
            'confidence': float(probability),
            'recommendation': 'Consult endocrinologist' if prediction == 1 else 'Normal monitoring'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400


@app.route('/api/predict/preeclampsia', methods=['POST'])
def predict_preeclampsia():
    """Predict preeclampsia risk"""
    try:
        if 'preeclampsia' not in models:
            return jsonify({'error': 'Model not loaded'}), 400
        
        data = request.json
        features = np.array([[
            data.get('age', 30),
            data.get('systolic_bp', 120),
            data.get('diastolic_bp', 80),
            data.get('urine_protein', 0.5),
            data.get('gestational_week', 28),
            data.get('platelets', 250),
            data.get('creatinine', 0.7),
            data.get('previous_preeclampsia', 0),
            data.get('bmi', 25)
        ]])
        
        scaler = scalers['preeclampsia']
        model = models['preeclampsia']
        
        X_scaled = scaler.transform(features)
        prediction = model.predict(X_scaled)[0]
        probability = model.predict_proba(X_scaled)[0].max()
        
        return jsonify({
            'preeclampsia_risk': 'Yes' if prediction == 1 else 'No',
            'confidence': float(probability),
            'recommendation': 'Monitor blood pressure closely' if prediction == 1 else 'Standard monitoring'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400


@app.route('/api/predict/neonatal-health', methods=['POST'])
def predict_neonatal_health():
    """Predict neonatal health risk"""
    try:
        if 'neonatal_health' not in models:
            return jsonify({'error': 'Model not loaded'}), 400
        
        data = request.json
        features = np.array([[
            data.get('gestational_age_weeks', 38),
            data.get('birth_weight_g', 3400),
            data.get('apgar_1min', 8),
            data.get('apgar_5min', 9),
            data.get('delivery_type', 0),
            data.get('maternal_infection', 0),
            data.get('neonatal_temp', 37.0),
            data.get('heart_rate', 130),
            data.get('respiratory_rate', 45),
            data.get('spo2', 97)
        ]])
        
        scaler = scalers['neonatal_health']
        model = models['neonatal_health']
        
        X_scaled = scaler.transform(features)
        prediction = model.predict(X_scaled)[0]
        probability = model.predict_proba(X_scaled)[0].max()
        
        risk_map = {0: 'Normal', 1: 'At Risk', 2: 'High Risk'}
        
        return jsonify({
            'neonatal_risk': risk_map.get(prediction, 'Unknown'),
            'confidence': float(probability),
            'recommendation': 'Close monitoring required' if prediction > 0 else 'Standard care'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400


@app.route('/api/predict/jaundice', methods=['POST'])
def predict_jaundice():
    """Predict neonatal jaundice risk"""
    try:
        if 'jaundice' not in models:
            return jsonify({'error': 'Model not loaded'}), 400
        
        data = request.json
        features = np.array([[
            data.get('age_hours', 12),
            data.get('gestational_age_weeks', 38),
            data.get('birth_weight_g', 3400),
            data.get('bilirubin_value', 5),
            data.get('feeding_method', 0),
            data.get('blood_group_incompatibility', 0)
        ]])
        
        scaler = scalers['jaundice']
        model = models['jaundice']
        
        X_scaled = scaler.transform(features)
        prediction = model.predict(X_scaled)[0]
        probability = model.predict_proba(X_scaled)[0].max()
        
        return jsonify({
            'jaundice_risk': 'High' if prediction == 1 else 'Low',
            'confidence': float(probability),
            'recommendation': 'Consider phototherapy' if prediction == 1 else 'Monitor bilirubin levels'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400


@app.route('/api/predict/sepsis', methods=['POST'])
def predict_sepsis():
    """Predict neonatal sepsis risk"""
    try:
        if 'sepsis' not in models:
            return jsonify({'error': 'Model not loaded'}), 400
        
        data = request.json
        features = np.array([[
            data.get('gestational_age_weeks', 38),
            data.get('birth_weight_g', 3400),
            data.get('postnatal_age_hours', 12),
            data.get('maternal_infection', 0),
            data.get('prolonged_rupture_membranes', 0),
            data.get('temperature', 37.0),
            data.get('heart_rate', 130),
            data.get('respiratory_rate', 45),
            data.get('wbc', 10),
            data.get('crp', 1)
        ]])
        
        scaler = scalers['sepsis']
        model = models['sepsis']
        
        X_scaled = scaler.transform(features)
        prediction = model.predict(X_scaled)[0]
        probability = model.predict_proba(X_scaled)[0].max()
        
        return jsonify({
            'sepsis_risk': 'High' if prediction == 1 else 'Low',
            'confidence': float(probability),
            'recommendation': 'Consider antibiotics' if prediction == 1 else 'Standard infection prevention'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400


if __name__ == '__main__':
    print("UMBILICA ML Model API Server")
    print(f"Models loaded: {len(models)}/10")
    print("Starting server on http://localhost:5000\n")
    app.run(debug=True, port=5000, host='0.0.0.0')
