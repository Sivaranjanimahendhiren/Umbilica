"""
UMBILICA Complete Model Training Script
Trains all 10 priority models and generates accuracy report
"""

import sys
import os
import pandas as pd
import numpy as np
import pickle
from datetime import datetime
import warnings
warnings.filterwarnings('ignore')

# Add current directory to path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from data_generator import (
    MaternalDataGenerator,
    FetalDataGenerator,
    NeonatalDataGenerator,
    BabyGrowthDataGenerator
)
from model_training import ModelTrainer


def save_model(model, scaler, model_name, output_dir='models'):
    """Save trained model and scaler"""
    os.makedirs(output_dir, exist_ok=True)
    
    model_path = os.path.join(output_dir, f"{model_name.replace(' ', '_')}.pkl")
    scaler_path = os.path.join(output_dir, f"{model_name.replace(' ', '_')}_scaler.pkl")
    
    with open(model_path, 'wb') as f:
        pickle.dump(model, f)
    
    with open(scaler_path, 'wb') as f:
        pickle.dump(scaler, f)
    
    print(f"✓ Saved {model_name}")


def main():
    print("\n" + "="*80)
    print("UMBILICA ML MODELS - COMPREHENSIVE TRAINING SUITE")
    print("="*80)
    print(f"Training started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")
    
    # Initialize trainer
    trainer = ModelTrainer(random_state=42)
    
    # ===== PRIORITY 1: MATERNAL RISK PREDICTION =====
    print("[1/10] Training Maternal Risk Prediction Model...")
    print("-" * 60)
    maternal_data = MaternalDataGenerator.generate_maternal_risk_data(n_samples=5000)
    X_maternal = maternal_data[['age', 'systolic_bp', 'diastolic_bp', 'blood_glucose', 
                                 'body_temperature', 'heart_rate', 'bmi']]
    y_maternal = maternal_data['risk_level']
    
    metrics_1, model_1 = trainer.train_maternal_risk_model(X_maternal, y_maternal)
    save_model(model_1, trainer.scalers["Maternal Risk Prediction"], "Maternal Risk Prediction")
    print(f"Accuracy: {metrics_1['accuracy']:.4f} | F1: {metrics_1['f1']:.4f}\n")
    
    # ===== PRIORITY 2: FETAL HEALTH CLASSIFICATION =====
    print("[2/10] Training Fetal Health Classification Model...")
    print("-" * 60)
    fetal_ctg_data = FetalDataGenerator.generate_ctg_data(n_samples=3000)
    ctg_features = ['baseline_fhr', 'accelerations', 'fetal_movement', 'uterine_contractions',
                    'light_decelerations', 'severe_decelerations', 'prolonged_decelerations',
                    'short_term_variability', 'long_term_variability', 'histogram_width',
                    'histogram_min', 'histogram_max', 'histogram_mean', 'histogram_median',
                    'histogram_variance', 'histogram_tendency']
    X_fetal_ctg = fetal_ctg_data[ctg_features]
    y_fetal_ctg = fetal_ctg_data['fetal_state']
    
    metrics_2, model_2 = trainer.train_fetal_health_model(X_fetal_ctg, y_fetal_ctg)
    save_model(model_2, trainer.scalers["Fetal Health Classification"], "Fetal Health Classification")
    print(f"Accuracy: {metrics_2['accuracy']:.4f} | F1: {metrics_2['f1']:.4f}\n")
    
    # ===== PRIORITY 3: FETAL GROWTH STATUS =====
    print("[3/10] Training Fetal Growth Assessment Model...")
    print("-" * 60)
    fetal_growth_data = FetalDataGenerator.generate_fetal_growth_data(n_samples=1500)
    # Create binary classification: Appropriate vs Abnormal
    fetal_growth_data['growth_status_binary'] = (fetal_growth_data['growth_status'] == 'Appropriate').astype(int)
    X_fetal_growth = fetal_growth_data[['gestational_age_weeks', 'bpd_mm', 'hc_mm', 'ac_mm', 'fl_mm']]
    y_fetal_growth = fetal_growth_data['growth_status_binary']
    
    metrics_3, model_3 = trainer.train_fetal_growth_model(X_fetal_growth, y_fetal_growth)
    save_model(model_3, trainer.scalers["Fetal Growth Status"], "Fetal Growth Status")
    print(f"Accuracy: {metrics_3['accuracy']:.4f} | F1: {metrics_3['f1']:.4f}\n")
    
    # ===== PRIORITY 4: GESTATIONAL DIABETES PREDICTION =====
    print("[4/10] Training Gestational Diabetes Prediction Model...")
    print("-" * 60)
    gdm_data = MaternalDataGenerator.generate_gestational_diabetes_data(n_samples=3000)
    X_gdm = gdm_data[['age', 'bmi', 'gestational_week', 'fasting_glucose', 'ogtt_1h', 
                      'ogtt_2h', 'family_history_diabetes', 'previous_gdm', 'hba1c']]
    y_gdm = gdm_data['gdm_risk']
    
    metrics_4, model_4 = trainer.train_gestational_diabetes_model(X_gdm, y_gdm)
    save_model(model_4, trainer.scalers["Gestational Diabetes Prediction"], "Gestational Diabetes Prediction")
    print(f"Accuracy: {metrics_4['accuracy']:.4f} | F1: {metrics_4['f1']:.4f}\n")
    
    # ===== PRIORITY 5: PREECLAMPSIA PREDICTION =====
    print("[5/10] Training Preeclampsia Prediction Model...")
    print("-" * 60)
    preeclampsia_data = MaternalDataGenerator.generate_preeclampsia_data(n_samples=2500)
    X_preeclampsia = preeclampsia_data[['age', 'systolic_bp', 'diastolic_bp', 'urine_protein',
                                         'gestational_week', 'platelets', 'creatinine', 
                                         'previous_preeclampsia', 'bmi']]
    y_preeclampsia = preeclampsia_data['preeclampsia_risk']
    
    metrics_5, model_5 = trainer.train_preeclampsia_model(X_preeclampsia, y_preeclampsia)
    save_model(model_5, trainer.scalers["Preeclampsia Prediction"], "Preeclampsia Prediction")
    print(f"Accuracy: {metrics_5['accuracy']:.4f} | F1: {metrics_5['f1']:.4f}\n")
    
    # ===== PRIORITY 6: MATERNAL ANEMIA RISK =====
    print("[6/10] Training Maternal Anemia Risk Model...")
    print("-" * 60)
    anemia_data = MaternalDataGenerator.generate_maternal_anemia_data(n_samples=2000)
    X_anemia = anemia_data[['haemoglobin', 'rbc', 'mcv', 'mch', 'mchc', 'ferritin', 
                            'age', 'gestational_week']]
    y_anemia = anemia_data['anemia_category']
    
    metrics_6, model_6 = trainer.train_maternal_anemia_model(X_anemia, y_anemia)
    save_model(model_6, trainer.scalers["Maternal Anemia Risk"], "Maternal Anemia Risk")
    print(f"Accuracy: {metrics_6['accuracy']:.4f} | F1: {metrics_6['f1']:.4f}\n")
    
    # ===== PRIORITY 7: NEONATAL HEALTH RISK ASSESSMENT =====
    print("[7/10] Training Neonatal Health Risk Assessment Model...")
    print("-" * 60)
    neonatal_health_data = NeonatalDataGenerator.generate_neonatal_health_data(n_samples=2000)
    X_neonatal = neonatal_health_data[['gestational_age_weeks', 'birth_weight_g', 'apgar_1min',
                                        'apgar_5min', 'delivery_type', 'maternal_infection',
                                        'neonatal_temp', 'heart_rate', 'respiratory_rate', 'spo2']]
    y_neonatal = neonatal_health_data['neonatal_risk']
    
    metrics_7, model_7 = trainer.train_neonatal_health_model(X_neonatal, y_neonatal)
    save_model(model_7, trainer.scalers["Neonatal Health Risk Assessment"], "Neonatal Health Risk Assessment")
    print(f"Accuracy: {metrics_7['accuracy']:.4f} | F1: {metrics_7['f1']:.4f}\n")
    
    # ===== PRIORITY 8: NEONATAL JAUNDICE RISK =====
    print("[8/10] Training Neonatal Jaundice Risk Model...")
    print("-" * 60)
    jaundice_data = NeonatalDataGenerator.generate_neonatal_jaundice_data(n_samples=1500)
    X_jaundice = jaundice_data[['age_hours', 'gestational_age_weeks', 'birth_weight_g', 
                                 'bilirubin_value', 'feeding_method', 'blood_group_incompatibility']]
    y_jaundice = jaundice_data['jaundice_risk']
    
    metrics_8, model_8 = trainer.train_neonatal_jaundice_model(X_jaundice, y_jaundice)
    save_model(model_8, trainer.scalers["Neonatal Jaundice Risk"], "Neonatal Jaundice Risk")
    print(f"Accuracy: {metrics_8['accuracy']:.4f} | F1: {metrics_8['f1']:.4f}\n")
    
    # ===== PRIORITY 9: NEONATAL SEPSIS RISK =====
    print("[9/10] Training Neonatal Sepsis Risk Model...")
    print("-" * 60)
    sepsis_data = NeonatalDataGenerator.generate_neonatal_sepsis_data(n_samples=1000)
    X_sepsis = sepsis_data[['gestational_age_weeks', 'birth_weight_g', 'postnatal_age_hours',
                            'maternal_infection', 'prolonged_rupture_membranes', 'temperature',
                            'heart_rate', 'respiratory_rate', 'wbc', 'crp']]
    y_sepsis = sepsis_data['sepsis_risk']
    
    metrics_9, model_9 = trainer.train_neonatal_sepsis_model(X_sepsis, y_sepsis)
    save_model(model_9, trainer.scalers["Neonatal Sepsis Risk"], "Neonatal Sepsis Risk")
    print(f"Accuracy: {metrics_9['accuracy']:.4f} | F1: {metrics_9['f1']:.4f}\n")
    
    # ===== PRIORITY 10: BABY GROWTH ASSESSMENT =====
    print("[10/10] Training Baby Growth Assessment Model...")
    print("-" * 60)
    baby_growth_data = BabyGrowthDataGenerator.generate_baby_growth_data(n_samples=2000)
    # Create classification based on weight category
    baby_growth_data['growth_category_encoded'] = pd.Categorical(
        baby_growth_data['weight_category'],
        categories=['Normal', 'Stunted', 'Severely Stunted', 'Overweight', 'Obese'],
        ordered=True
    ).codes
    
    X_baby_growth = baby_growth_data[['age_days', 'weight_kg', 'length_cm', 'head_circumference_cm']]
    y_baby_growth = baby_growth_data['growth_category_encoded']
    
    metrics_10, model_10 = trainer.train_baby_growth_model(X_baby_growth, y_baby_growth)
    save_model(model_10, trainer.scalers["Baby Growth Assessment"], "Baby Growth Assessment")
    print(f"Accuracy: {metrics_10['accuracy']:.4f} | F1: {metrics_10['f1']:.4f}\n")
    
    # ===== PRINT SUMMARY =====
    trainer.print_results()
    
    # Save results to CSV
    results_df = trainer.get_results_summary()
    results_df.to_csv('model_results.csv')
    print("✓ Results saved to 'model_results.csv'\n")
    
    print("="*80)
    print(f"Training completed at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print("="*80 + "\n")
    
    return trainer, results_df


if __name__ == "__main__":
    trainer, results = main()
