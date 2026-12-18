"""
Synthetic Data Generation for UMBILICA Models
Generates realistic medical data for training when real datasets are limited
"""

import numpy as np
import pandas as pd
from datetime import datetime, timedelta
import warnings
warnings.filterwarnings('ignore')

class MaternalDataGenerator:
    """Generate synthetic maternal health data"""
    
    @staticmethod
    def generate_maternal_risk_data(n_samples=5000):
        """
        Generate synthetic maternal health risk dataset
        Based on UCI Maternal Health Risk format
        """
        np.random.seed(42)
        
        data = {
            'age': np.random.randint(18, 55, n_samples),
            'systolic_bp': np.random.normal(120, 15, n_samples).astype(int),
            'diastolic_bp': np.random.normal(80, 10, n_samples).astype(int),
            'blood_glucose': np.random.normal(100, 20, n_samples).astype(int),
            'body_temperature': np.random.normal(37.0, 0.5, n_samples),
            'heart_rate': np.random.normal(75, 15, n_samples).astype(int),
            'bmi': np.random.normal(24, 4, n_samples),
        }
        
        df = pd.DataFrame(data)
        
        # Assign risk levels based on medical criteria
        risk_levels = []
        for idx, row in df.iterrows():
            risk_score = 0
            
            # Age risk (extremes are risky)
            if row['age'] < 20 or row['age'] > 45:
                risk_score += 2
            
            # Blood pressure risk
            if row['systolic_bp'] > 140 or row['diastolic_bp'] > 90:
                risk_score += 2
            elif row['systolic_bp'] > 130 or row['diastolic_bp'] > 80:
                risk_score += 1
            
            # Blood glucose risk (gestational diabetes indicator)
            if row['blood_glucose'] > 140:
                risk_score += 2
            elif row['blood_glucose'] > 120:
                risk_score += 1
            
            # Temperature risk (fever indicator)
            if row['body_temperature'] > 38.5:
                risk_score += 2
            elif row['body_temperature'] > 37.5:
                risk_score += 1
            
            # Heart rate risk
            if row['heart_rate'] > 100 or row['heart_rate'] < 60:
                risk_score += 1
            
            # BMI risk
            if row['bmi'] > 30 or row['bmi'] < 18.5:
                risk_score += 1
            
            # Classify risk
            if risk_score >= 5:
                risk_levels.append(2)  # High risk
            elif risk_score >= 2:
                risk_levels.append(1)  # Medium risk
            else:
                risk_levels.append(0)  # Low risk
        
        df['risk_level'] = risk_levels
        
        # Add clinical realism: extreme values correlate with high risk
        high_risk_indices = df[df['risk_level'] == 2].index
        df.loc[high_risk_indices, 'systolic_bp'] = np.maximum(df.loc[high_risk_indices, 'systolic_bp'], 140)
        df.loc[high_risk_indices, 'blood_glucose'] = np.maximum(df.loc[high_risk_indices, 'blood_glucose'], 140)
        
        return df
    
    @staticmethod
    def generate_gestational_diabetes_data(n_samples=3000):
        """Generate synthetic gestational diabetes dataset"""
        np.random.seed(42)
        
        data = {
            'age': np.random.randint(18, 50, n_samples),
            'bmi': np.random.normal(25, 5, n_samples),
            'gestational_week': np.random.randint(16, 28, n_samples),
            'fasting_glucose': np.random.normal(90, 15, n_samples),
            'ogtt_1h': np.random.normal(130, 25, n_samples),
            'ogtt_2h': np.random.normal(110, 20, n_samples),
            'family_history_diabetes': np.random.binomial(1, 0.3, n_samples),
            'previous_gdm': np.random.binomial(1, 0.15, n_samples),
            'hba1c': np.random.normal(5.3, 0.6, n_samples),
        }
        
        df = pd.DataFrame(data)
        
        # Generate GDM labels based on diagnostic criteria
        gdm_risk = []
        for idx, row in df.iterrows():
            risk_score = 0
            
            if row['bmi'] > 30:
                risk_score += 2
            if row['fasting_glucose'] > 100:
                risk_score += 1.5
            if row['ogtt_1h'] > 155:
                risk_score += 2
            if row['ogtt_2h'] > 140:
                risk_score += 1.5
            if row['family_history_diabetes']:
                risk_score += 1
            if row['previous_gdm']:
                risk_score += 2
            if row['age'] > 35:
                risk_score += 0.5
            if row['hba1c'] > 5.9:
                risk_score += 1.5
            
            # Classify: GDM if score >= 4
            gdm_risk.append(1 if risk_score >= 4 else 0)
        
        df['gdm_risk'] = gdm_risk
        df['gdm_probability'] = df.apply(lambda row: min(row['hba1c'] * 10 + row['fasting_glucose'] / 20, 100) / 100, axis=1)
        
        return df
    
    @staticmethod
    def generate_preeclampsia_data(n_samples=2500):
        """Generate synthetic preeclampsia risk dataset"""
        np.random.seed(42)
        
        data = {
            'age': np.random.randint(18, 50, n_samples),
            'systolic_bp': np.random.normal(118, 18, n_samples),
            'diastolic_bp': np.random.normal(76, 12, n_samples),
            'urine_protein': np.random.exponential(0.5, n_samples),
            'gestational_week': np.random.randint(16, 40, n_samples),
            'platelets': np.random.normal(250, 50, n_samples),
            'creatinine': np.random.normal(0.7, 0.2, n_samples),
            'previous_preeclampsia': np.random.binomial(1, 0.1, n_samples),
            'bmi': np.random.normal(25, 5, n_samples),
        }
        
        df = pd.DataFrame(data)
        
        # Preeclampsia diagnosis criteria
        preeclampsia_risk = []
        for idx, row in df.iterrows():
            # Diagnostic criteria: BP >=140/90 AND proteinuria
            has_hypertension = row['systolic_bp'] >= 140 or row['diastolic_bp'] >= 90
            has_proteinuria = row['urine_protein'] >= 1.0  # 1+ or more
            
            risk_score = 0
            if has_hypertension:
                risk_score += 2
            if has_proteinuria:
                risk_score += 2
            if row['previous_preeclampsia']:
                risk_score += 2
            if row['platelets'] < 150:
                risk_score += 1
            if row['creatinine'] > 1.1:
                risk_score += 1
            if row['bmi'] > 30:
                risk_score += 0.5
            
            preeclampsia_risk.append(1 if risk_score >= 3 else 0)
        
        df['preeclampsia_risk'] = preeclampsia_risk
        
        return df
    
    @staticmethod
    def generate_maternal_anemia_data(n_samples=2000):
        """Generate synthetic maternal anemia dataset"""
        np.random.seed(42)
        
        data = {
            'haemoglobin': np.random.normal(12.0, 1.5, n_samples),
            'rbc': np.random.normal(4.2, 0.6, n_samples),
            'mcv': np.random.normal(82, 8, n_samples),
            'mch': np.random.normal(27, 3, n_samples),
            'mchc': np.random.normal(33, 2, n_samples),
            'ferritin': np.random.gamma(2, 2, n_samples),
            'age': np.random.randint(18, 50, n_samples),
            'gestational_week': np.random.randint(8, 40, n_samples),
        }
        
        df = pd.DataFrame(data)
        
        # Anemia classification
        anemia_category = []
        for idx, row in df.iterrows():
            if row['haemoglobin'] >= 11.0:
                if row['mcv'] >= 100:
                    anemia_category.append(0)  # Normal or macrocytic
                elif row['mcv'] < 80:
                    anemia_category.append(1)  # Microcytic (iron deficiency)
                else:
                    anemia_category.append(0)  # Normal
            else:
                if row['mcv'] < 80:
                    anemia_category.append(2)  # Moderate microcytic anemia
                else:
                    anemia_category.append(1)  # Moderate normocytic anemia
        
        df['anemia_category'] = anemia_category
        df['is_anemic'] = (df['haemoglobin'] < 11.0).astype(int)
        
        return df


class FetalDataGenerator:
    """Generate synthetic fetal health data"""
    
    @staticmethod
    def generate_ctg_data(n_samples=3000):
        """
        Generate synthetic CTG (Cardiotocography) data
        Based on UCI CTG dataset structure
        """
        np.random.seed(42)
        
        data = {
            'baseline_fhr': np.random.normal(140, 15, n_samples).astype(int),
            'accelerations': np.random.normal(5, 3, n_samples).astype(int),
            'fetal_movement': np.random.normal(3, 2, n_samples).astype(int),
            'uterine_contractions': np.random.normal(2, 1.5, n_samples).astype(int),
            'light_decelerations': np.random.normal(1, 1.5, n_samples).astype(int),
            'severe_decelerations': np.random.normal(0, 1, n_samples).astype(int),
            'prolonged_decelerations': np.random.binomial(1, 0.1, n_samples),
            'short_term_variability': np.random.normal(12, 5, n_samples),
            'long_term_variability': np.random.normal(25, 10, n_samples),
            'histogram_width': np.random.normal(60, 20, n_samples).astype(int),
            'histogram_min': np.random.normal(60, 15, n_samples).astype(int),
            'histogram_max': np.random.normal(180, 20, n_samples).astype(int),
            'histogram_mean': np.random.normal(120, 15, n_samples).astype(int),
            'histogram_median': np.random.normal(118, 15, n_samples).astype(int),
            'histogram_variance': np.random.normal(100, 50, n_samples).astype(int),
            'histogram_tendency': np.random.choice([-1, 0, 1], n_samples),
        }
        
        df = pd.DataFrame(data)
        
        # Classify fetal state
        fetal_state = []
        for idx, row in df.iterrows():
            state_score = 0
            
            # Normal baseline: 110-160 bpm
            if row['baseline_fhr'] < 110 or row['baseline_fhr'] > 160:
                state_score += 3
            elif row['baseline_fhr'] < 120 or row['baseline_fhr'] > 150:
                state_score += 1
            
            # Accelerations: good sign
            if row['accelerations'] < 2:
                state_score += 2
            
            # Decelerations: bad sign
            if row['severe_decelerations'] > 0:
                state_score += 3
            if row['prolonged_decelerations']:
                state_score += 2
            if row['light_decelerations'] > 3:
                state_score += 1
            
            # Variability
            if row['short_term_variability'] < 3 or row['long_term_variability'] < 10:
                state_score += 2
            
            # Classify: Normal (0), Suspect (1), Pathologic (2)
            if state_score >= 7:
                fetal_state.append(2)  # Pathologic
            elif state_score >= 3:
                fetal_state.append(1)  # Suspect
            else:
                fetal_state.append(0)  # Normal
        
        df['fetal_state'] = fetal_state
        df['fetal_health'] = df['fetal_state'].map({0: 'Normal', 1: 'Suspect', 2: 'Pathologic'})
        
        return df
    
    @staticmethod
    def generate_fetal_growth_data(n_samples=1500):
        """Generate synthetic fetal biometry and growth data"""
        np.random.seed(42)
        
        data = {
            'gestational_age_weeks': np.random.randint(16, 40, n_samples),
            'bpd_mm': np.random.normal(60, 15, n_samples),
            'hc_mm': np.random.normal(190, 50, n_samples),
            'ac_mm': np.random.normal(180, 50, n_samples),
            'fl_mm': np.random.normal(45, 15, n_samples),
        }
        
        df = pd.DataFrame(data)
        
        # Estimate fetal weight using Hadlock formula
        def estimate_fetal_weight(bpd, ac, fl):
            log_weight = 1.326 - 0.00326*ac*fl + 0.0107*bpd + 0.000595*ac*bpd - 7.993
            return np.exp(log_weight) * 1000  # in grams
        
        df['estimated_fetal_weight_g'] = df.apply(
            lambda row: estimate_fetal_weight(row['bpd_mm'], row['ac_mm'], row['fl_mm']),
            axis=1
        )
        
        # Growth classification
        df['growth_status'] = df['estimated_fetal_weight_g'].apply(
            lambda w: 'Appropriate' if w > 500 and w < 4500 else 'Abnormal'
        )
        
        return df


class NeonatalDataGenerator:
    """Generate synthetic neonatal health data"""
    
    @staticmethod
    def generate_neonatal_health_data(n_samples=2000):
        """Generate synthetic neonatal health risk assessment data"""
        np.random.seed(42)
        
        data = {
            'gestational_age_weeks': np.random.normal(38.5, 2, n_samples),
            'birth_weight_g': np.random.normal(3400, 600, n_samples),
            'apgar_1min': np.random.normal(7.5, 1.5, n_samples).astype(int),
            'apgar_5min': np.random.normal(8.5, 0.8, n_samples).astype(int),
            'delivery_type': np.random.choice([0, 1], n_samples),  # 0=vaginal, 1=cesarean
            'maternal_infection': np.random.binomial(1, 0.1, n_samples),
            'neonatal_temp': np.random.normal(37.0, 0.5, n_samples),
            'heart_rate': np.random.normal(130, 20, n_samples).astype(int),
            'respiratory_rate': np.random.normal(45, 15, n_samples).astype(int),
            'spo2': np.random.normal(97, 2, n_samples),
        }
        
        df = pd.DataFrame(data)
        
        # Risk assessment
        neonatal_risk = []
        for idx, row in df.iterrows():
            risk_score = 0
            
            # Prematurity risk
            if row['gestational_age_weeks'] < 37:
                risk_score += 2
            
            # Low birth weight
            if row['birth_weight_g'] < 2500:
                risk_score += 2
            elif row['birth_weight_g'] > 4500:
                risk_score += 1
            
            # Apgar scores
            if row['apgar_1min'] < 7:
                risk_score += 2
            if row['apgar_5min'] < 7:
                risk_score += 2
            
            # Maternal infection
            if row['maternal_infection']:
                risk_score += 2
            
            # Vital signs abnormality
            if row['neonatal_temp'] < 36.5 or row['neonatal_temp'] > 37.5:
                risk_score += 1
            if row['spo2'] < 95:
                risk_score += 2
            
            # Classify: Normal (0), At Risk (1), High Risk (2)
            if risk_score >= 6:
                neonatal_risk.append(2)
            elif risk_score >= 2:
                neonatal_risk.append(1)
            else:
                neonatal_risk.append(0)
        
        df['neonatal_risk'] = neonatal_risk
        
        return df
    
    @staticmethod
    def generate_neonatal_jaundice_data(n_samples=1500):
        """Generate synthetic neonatal jaundice risk data"""
        np.random.seed(42)
        
        data = {
            'age_hours': np.random.randint(1, 168, n_samples),
            'gestational_age_weeks': np.random.normal(38, 2, n_samples),
            'birth_weight_g': np.random.normal(3400, 600, n_samples),
            'bilirubin_value': np.random.gamma(2, 2, n_samples),
            'feeding_method': np.random.choice([0, 1, 2], n_samples),  # 0=breast, 1=bottle, 2=mixed
            'blood_group_incompatibility': np.random.binomial(1, 0.05, n_samples),
        }
        
        df = pd.DataFrame(data)
        
        # Jaundice risk using Bhutani nomogram-based logic
        jaundice_risk = []
        for idx, row in df.iterrows():
            risk_score = 0
            
            # Age factor (phototherapy threshold changes with age)
            if row['age_hours'] < 24:
                threshold = 15
            elif row['age_hours'] < 48:
                threshold = 18
            else:
                threshold = 20
            
            if row['bilirubin_value'] > threshold:
                risk_score += 2
            elif row['bilirubin_value'] > threshold * 0.7:
                risk_score += 1
            
            # Prematurity
            if row['gestational_age_weeks'] < 38:
                risk_score += 1
            
            # Low birth weight
            if row['birth_weight_g'] < 2500:
                risk_score += 1
            
            # Feeding difficulties
            if row['feeding_method'] != 1:  # Not exclusive bottle
                risk_score += 0.5
            
            # Hemolysis
            if row['blood_group_incompatibility']:
                risk_score += 2
            
            jaundice_risk.append(1 if risk_score >= 2.5 else 0)
        
        df['jaundice_risk'] = jaundice_risk
        df['bilirubin_category'] = pd.cut(df['bilirubin_value'], 
                                           bins=[0, 5, 10, 15, 20, 100], 
                                           labels=['Normal', 'Mild', 'Moderate', 'High', 'Very High'])
        
        return df
    
    @staticmethod
    def generate_neonatal_sepsis_data(n_samples=1000):
        """Generate synthetic neonatal sepsis risk data"""
        np.random.seed(42)
        
        data = {
            'gestational_age_weeks': np.random.normal(37, 3, n_samples),
            'birth_weight_g': np.random.normal(3200, 700, n_samples),
            'postnatal_age_hours': np.random.randint(0, 72, n_samples),
            'maternal_infection': np.random.binomial(1, 0.15, n_samples),
            'prolonged_rupture_membranes': np.random.binomial(1, 0.1, n_samples),
            'temperature': np.random.normal(37.0, 0.8, n_samples),
            'heart_rate': np.random.normal(130, 25, n_samples).astype(int),
            'respiratory_rate': np.random.normal(45, 15, n_samples).astype(int),
            'wbc': np.random.normal(10, 4, n_samples),
            'crp': np.random.exponential(1, n_samples),
        }
        
        df = pd.DataFrame(data)
        
        # Sepsis risk
        sepsis_risk = []
        for idx, row in df.iterrows():
            risk_score = 0
            
            # Prematurity
            if row['gestational_age_weeks'] < 35:
                risk_score += 2
            
            # Low birth weight
            if row['birth_weight_g'] < 1500:
                risk_score += 2
            
            # Maternal risk factors
            if row['maternal_infection']:
                risk_score += 2
            if row['prolonged_rupture_membranes']:
                risk_score += 1
            
            # Vital sign abnormalities
            if row['temperature'] < 36 or row['temperature'] > 38:
                risk_score += 2
            if row['heart_rate'] > 180 or row['heart_rate'] < 100:
                risk_score += 1
            if row['respiratory_rate'] > 60 or row['respiratory_rate'] < 30:
                risk_score += 1
            
            # Lab abnormalities
            if row['wbc'] > 25 or row['wbc'] < 5:
                risk_score += 1
            if row['crp'] > 10:
                risk_score += 2
            
            sepsis_risk.append(1 if risk_score >= 4 else 0)
        
        df['sepsis_risk'] = sepsis_risk
        
        return df


class BabyGrowthDataGenerator:
    """Generate synthetic baby growth data"""
    
    @staticmethod
    def generate_baby_growth_data(n_samples=2000):
        """Generate synthetic baby growth assessment data using WHO standards"""
        np.random.seed(42)
        
        data = {
            'age_days': np.random.randint(0, 1825, n_samples),  # 0-5 years
            'sex': np.random.choice(['M', 'F'], n_samples),
            'weight_kg': np.random.normal(3.5, 2, n_samples),
            'length_cm': np.random.normal(50, 15, n_samples),
            'head_circumference_cm': np.random.normal(35, 8, n_samples),
        }
        
        df = pd.DataFrame(data)
        
        # WHO z-score estimation (simplified)
        def calculate_z_score(value, population_mean, population_std):
            return (value - population_mean) / population_std
        
        # Weight-for-age
        df['weight_z_score'] = df.apply(
            lambda row: calculate_z_score(row['weight_kg'], 3.5, 1.2),
            axis=1
        )
        
        # Length-for-age
        df['length_z_score'] = df.apply(
            lambda row: calculate_z_score(row['length_cm'], 50, 15),
            axis=1
        )
        
        # HC-for-age
        df['hc_z_score'] = df.apply(
            lambda row: calculate_z_score(row['head_circumference_cm'], 35, 8),
            axis=1
        )
        
        # Growth categories
        def classify_growth(z_score):
            if z_score < -2:
                return 'Severely Stunted'
            elif z_score < -1:
                return 'Stunted'
            elif z_score < 1:
                return 'Normal'
            elif z_score < 2:
                return 'Overweight'
            else:
                return 'Obese'
        
        df['weight_category'] = df['weight_z_score'].apply(classify_growth)
        df['length_category'] = df['length_z_score'].apply(classify_growth)
        
        return df


# Export all generators
__all__ = [
    'MaternalDataGenerator',
    'FetalDataGenerator',
    'NeonatalDataGenerator',
    'BabyGrowthDataGenerator'
]
