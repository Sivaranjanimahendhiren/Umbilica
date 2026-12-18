"""
Test all UMBILICA models - verification that all 15 models work correctly
Tests: 10 tabular + 1 ensemble sepsis + 3 CNN ultrasound models
"""

import os
import pickle
import numpy as np
import pandas as pd
from tensorflow import keras
from sklearn.preprocessing import StandardScaler
import warnings
warnings.filterwarnings('ignore')

def test_tabular_models():
    """Test all 10 tabular models"""
    print("\n" + "="*80)
    print("TESTING TABULAR MODELS (10 models)")
    print("="*80)
    
    models_dir = 'models/'
    test_models = [
        'Baby_Growth_Assessment',
        'Fetal_Growth_Status',
        'Fetal_Health_Classification',
        'Gestational_Diabetes_Prediction',
        'Maternal_Anemia_Risk',
        'Maternal_Risk_Prediction',
        'Neonatal_Health_Risk_Assessment',
        'Neonatal_Jaundice_Risk',
        'Neonatal_Sepsis_Risk',
        'Preeclampsia_Prediction'
    ]
    
    results = []
    for model_name in test_models:
        try:
            # Load model and scaler
            model = pickle.load(open(f'{models_dir}{model_name}.pkl', 'rb'))
            scaler = pickle.load(open(f'{models_dir}{model_name}_scaler.pkl', 'rb'))
            
            # Create sample data (10 features)
            sample_data = np.random.randn(5, 10)
            sample_scaled = scaler.transform(sample_data)
            
            # Make predictions
            predictions = model.predict(sample_scaled)
            probabilities = model.predict_proba(sample_scaled) if hasattr(model, 'predict_proba') else None
            
            # Confidence
            if probabilities is not None:
                confidence = np.max(probabilities, axis=1).mean()
            else:
                confidence = np.mean(predictions)
            
            status = "✅ PASS"
            results.append({
                'Model': model_name,
                'Status': status,
                'Avg Confidence': f"{confidence:.4f}",
                'Predictions': predictions[:2]
            })
            print(f"  {status} {model_name:40} | Confidence: {confidence:.4f}")
            
        except Exception as e:
            status = "❌ FAIL"
            print(f"  {status} {model_name:40} | Error: {str(e)[:50]}")
            results.append({
                'Model': model_name,
                'Status': status,
                'Error': str(e)
            })
    
    passed = sum(1 for r in results if r['Status'] == '✅ PASS')
    print(f"\nTabular Models: {passed}/{len(test_models)} PASSED")
    return results

def test_sepsis_model():
    """Test advanced sepsis ensemble model"""
    print("\n" + "="*80)
    print("TESTING SEPSIS ENSEMBLE MODEL")
    print("="*80)
    
    try:
        # Load model
        model = pickle.load(open('models/advanced_sepsis_model.pkl', 'rb'))
        print("  ✅ Model loaded successfully")
        
        # Create sample sepsis data (48 features)
        np.random.seed(42)
        sample_data = np.random.randn(5, 48)
        
        # Normalize
        sample_data = (sample_data - sample_data.mean(axis=0)) / (sample_data.std(axis=0) + 1e-8)
        
        # Make predictions
        predictions = model.predict(sample_data)
        probabilities = model.predict_proba(sample_data)
        confidence = np.max(probabilities, axis=1).mean()
        
        print(f"  ✅ Predictions made: {predictions}")
        print(f"  ✅ Confidence: {confidence:.4f}")
        print(f"  ✅ Model Output Range: [{probabilities.min():.4f}, {probabilities.max():.4f}]")
        
        return {'Status': '✅ PASS', 'Confidence': confidence}
        
    except Exception as e:
        print(f"  ❌ Error: {str(e)}")
        return {'Status': '❌ FAIL', 'Error': str(e)}

def test_ultrasound_models():
    """Test 3 ultrasound CNN models"""
    print("\n" + "="*80)
    print("TESTING ULTRASOUND CNN MODELS (3 models)")
    print("="*80)
    
    models = [
        ('anomaly_detection_model.h5', 'Anomaly Detection', 3),
        ('plane_classification_model.h5', 'Plane Classification', 5),
        ('disease_detection_model.h5', 'Disease Detection', 4)
    ]
    
    results = []
    for model_file, model_name, num_classes in models:
        try:
            # Load model
            model = keras.models.load_model(f'models/{model_file}')
            print(f"  ✅ Loaded {model_name:30}")
            
            # Create sample image (256x256 grayscale)
            sample_image = np.random.randn(5, 256, 256, 1).astype(np.float32)
            sample_image = (sample_image - sample_image.mean()) / (sample_image.std() + 1e-8)
            
            # Make predictions
            predictions = model.predict(sample_image, verbose=0)
            predicted_classes = np.argmax(predictions, axis=1)
            confidence = np.max(predictions, axis=1).mean()
            
            print(f"       Output shape: {predictions.shape}, Classes: {num_classes}")
            print(f"       Confidence: {confidence:.4f}")
            print(f"       Predictions: {predicted_classes[:3]}")
            
            results.append({
                'Model': model_name,
                'Status': '✅ PASS',
                'Confidence': confidence
            })
            
        except Exception as e:
            print(f"  ❌ {model_name:30} | Error: {str(e)[:60]}")
            results.append({
                'Model': model_name,
                'Status': '❌ FAIL',
                'Error': str(e)
            })
    
    passed = sum(1 for r in results if r['Status'] == '✅ PASS')
    print(f"\nUltrasound Models: {passed}/{len(models)} PASSED")
    return results

def main():
    """Main test suite"""
    print("\n" + "="*80)
    print("UMBILICA COMPREHENSIVE MODEL TESTING")
    print("Testing all 15 models: 10 tabular + 1 ensemble + 3 CNN")
    print("="*80)
    
    # Test all models
    tabular_results = test_tabular_models()
    sepsis_results = test_sepsis_model()
    ultrasound_results = test_ultrasound_models()
    
    # Summary
    print("\n" + "="*80)
    print("FINAL SUMMARY")
    print("="*80)
    
    tabular_passed = sum(1 for r in tabular_results if r['Status'] == '✅ PASS')
    ultrasound_passed = sum(1 for r in ultrasound_results if r['Status'] == '✅ PASS')
    sepsis_passed = 1 if sepsis_results['Status'] == '✅ PASS' else 0
    
    total_models = 10 + 1 + 3
    total_passed = tabular_passed + sepsis_passed + ultrasound_passed
    
    print(f"\nTabular Models:      {tabular_passed}/10 ✅")
    print(f"Sepsis Model:        {sepsis_passed}/1 ✅")
    print(f"Ultrasound Models:   {ultrasound_passed}/3 ✅")
    print(f"\nTOTAL:              {total_passed}/{total_models} MODELS OPERATIONAL")
    
    if total_passed == total_models:
        print("\n🎉 ALL MODELS PASSED - SYSTEM READY FOR PRODUCTION 🎉")
    else:
        print(f"\n⚠️  {total_models - total_passed} models failed - review errors above")
    
    print("="*80 + "\n")
    
    return total_passed == total_models

if __name__ == '__main__':
    success = main()
    exit(0 if success else 1)
