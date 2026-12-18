"""
UMBILICA ML Model Training Pipeline
Trains and evaluates all 10 priority models with accuracy metrics
"""

import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split, cross_val_score, StratifiedKFold
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    roc_auc_score, confusion_matrix, classification_report,
    roc_curve, auc, precision_recall_curve
)
from xgboost import XGBClassifier
import warnings
warnings.filterwarnings('ignore')

class ModelTrainer:
    """Train and evaluate ML models"""
    
    def __init__(self, random_state=42):
        self.random_state = random_state
        self.models = {}
        self.scalers = {}
        self.results = {}
    
    def evaluate_model(self, y_true, y_pred, y_pred_proba=None, model_name="Model"):
        """Comprehensive model evaluation"""
        
        metrics = {
            'model': model_name,
            'accuracy': accuracy_score(y_true, y_pred),
            'precision': precision_score(y_true, y_pred, average='weighted', zero_division=0),
            'recall': recall_score(y_true, y_pred, average='weighted', zero_division=0),
            'f1': f1_score(y_true, y_pred, average='weighted', zero_division=0),
        }
        
        if y_pred_proba is not None and len(np.unique(y_true)) == 2:
            metrics['auroc'] = roc_auc_score(y_true, y_pred_proba[:, 1])
        
        return metrics
    
    def train_maternal_risk_model(self, X, y, model_name="Maternal Risk Prediction"):
        """Train maternal risk prediction model"""
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=self.random_state, stratify=y
        )
        
        # Scale features
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # Train XGBoost
        xgb_model = XGBClassifier(
            n_estimators=200,
            max_depth=6,
            learning_rate=0.1,
            subsample=0.8,
            colsample_bytree=0.8,
            random_state=self.random_state,
            eval_metric='mlogloss'
        )
        xgb_model.fit(X_train_scaled, y_train)
        
        # Predictions
        y_pred = xgb_model.predict(X_test_scaled)
        y_pred_proba = xgb_model.predict_proba(X_test_scaled)
        
        # Evaluate
        metrics = self.evaluate_model(y_test, y_pred, y_pred_proba, model_name)
        self.results[model_name] = metrics
        self.models[model_name] = xgb_model
        self.scalers[model_name] = scaler
        
        return metrics, xgb_model
    
    def train_fetal_health_model(self, X, y, model_name="Fetal Health Classification"):
        """Train fetal health classification model"""
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=self.random_state, stratify=y
        )
        
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # XGBoost with multi-class support
        xgb_model = XGBClassifier(
            n_estimators=200,
            max_depth=7,
            learning_rate=0.1,
            subsample=0.9,
            colsample_bytree=0.9,
            random_state=self.random_state,
            eval_metric='mlogloss',
            objective='multi:softmax',
            num_class=3
        )
        xgb_model.fit(X_train_scaled, y_train)
        
        y_pred = xgb_model.predict(X_test_scaled)
        y_pred_proba = xgb_model.predict_proba(X_test_scaled)
        
        metrics = self.evaluate_model(y_test, y_pred, y_pred_proba, model_name)
        self.results[model_name] = metrics
        self.models[model_name] = xgb_model
        self.scalers[model_name] = scaler
        
        return metrics, xgb_model
    
    def train_gestational_diabetes_model(self, X, y, model_name="Gestational Diabetes Prediction"):
        """Train GDM prediction model"""
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=self.random_state, stratify=y
        )
        
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # Ensemble approach
        xgb_model = XGBClassifier(
            n_estimators=250,
            max_depth=6,
            learning_rate=0.08,
            subsample=0.85,
            random_state=self.random_state
        )
        xgb_model.fit(X_train_scaled, y_train)
        
        y_pred = xgb_model.predict(X_test_scaled)
        y_pred_proba = xgb_model.predict_proba(X_test_scaled)
        
        metrics = self.evaluate_model(y_test, y_pred, y_pred_proba, model_name)
        self.results[model_name] = metrics
        self.models[model_name] = xgb_model
        self.scalers[model_name] = scaler
        
        return metrics, xgb_model
    
    def train_preeclampsia_model(self, X, y, model_name="Preeclampsia Prediction"):
        """Train preeclampsia prediction model"""
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=self.random_state, stratify=y
        )
        
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # XGBoost optimized for imbalanced data
        xgb_model = XGBClassifier(
            n_estimators=200,
            max_depth=5,
            learning_rate=0.1,
            scale_pos_weight=(y_train == 0).sum() / (y_train == 1).sum(),
            random_state=self.random_state
        )
        xgb_model.fit(X_train_scaled, y_train)
        
        y_pred = xgb_model.predict(X_test_scaled)
        y_pred_proba = xgb_model.predict_proba(X_test_scaled)
        
        metrics = self.evaluate_model(y_test, y_pred, y_pred_proba, model_name)
        self.results[model_name] = metrics
        self.models[model_name] = xgb_model
        self.scalers[model_name] = scaler
        
        return metrics, xgb_model
    
    def train_maternal_anemia_model(self, X, y, model_name="Maternal Anemia Risk"):
        """Train maternal anemia classification model"""
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=self.random_state, stratify=y
        )
        
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        rf_model = RandomForestClassifier(
            n_estimators=150,
            max_depth=10,
            min_samples_split=5,
            random_state=self.random_state
        )
        rf_model.fit(X_train_scaled, y_train)
        
        y_pred = rf_model.predict(X_test_scaled)
        y_pred_proba = rf_model.predict_proba(X_test_scaled)
        
        metrics = self.evaluate_model(y_test, y_pred, y_pred_proba, model_name)
        self.results[model_name] = metrics
        self.models[model_name] = rf_model
        self.scalers[model_name] = scaler
        
        return metrics, rf_model
    
    def train_fetal_growth_model(self, X, y, model_name="Fetal Growth Status"):
        """Train fetal growth classification model"""
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=self.random_state, stratify=y
        )
        
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        xgb_model = XGBClassifier(
            n_estimators=200,
            max_depth=6,
            learning_rate=0.1,
            random_state=self.random_state
        )
        xgb_model.fit(X_train_scaled, y_train)
        
        y_pred = xgb_model.predict(X_test_scaled)
        y_pred_proba = xgb_model.predict_proba(X_test_scaled)
        
        metrics = self.evaluate_model(y_test, y_pred, y_pred_proba, model_name)
        self.results[model_name] = metrics
        self.models[model_name] = xgb_model
        self.scalers[model_name] = scaler
        
        return metrics, xgb_model
    
    def train_neonatal_health_model(self, X, y, model_name="Neonatal Health Risk Assessment"):
        """Train neonatal health risk model"""
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=self.random_state, stratify=y
        )
        
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        xgb_model = XGBClassifier(
            n_estimators=200,
            max_depth=6,
            learning_rate=0.1,
            subsample=0.85,
            random_state=self.random_state,
            eval_metric='mlogloss'
        )
        xgb_model.fit(X_train_scaled, y_train)
        
        y_pred = xgb_model.predict(X_test_scaled)
        y_pred_proba = xgb_model.predict_proba(X_test_scaled)
        
        metrics = self.evaluate_model(y_test, y_pred, y_pred_proba, model_name)
        self.results[model_name] = metrics
        self.models[model_name] = xgb_model
        self.scalers[model_name] = scaler
        
        return metrics, xgb_model
    
    def train_neonatal_jaundice_model(self, X, y, model_name="Neonatal Jaundice Risk"):
        """Train neonatal jaundice prediction model"""
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=self.random_state, stratify=y
        )
        
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        xgb_model = XGBClassifier(
            n_estimators=200,
            max_depth=5,
            learning_rate=0.1,
            scale_pos_weight=(y_train == 0).sum() / max(1, (y_train == 1).sum()),
            random_state=self.random_state
        )
        xgb_model.fit(X_train_scaled, y_train)
        
        y_pred = xgb_model.predict(X_test_scaled)
        y_pred_proba = xgb_model.predict_proba(X_test_scaled)
        
        metrics = self.evaluate_model(y_test, y_pred, y_pred_proba, model_name)
        self.results[model_name] = metrics
        self.models[model_name] = xgb_model
        self.scalers[model_name] = scaler
        
        return metrics, xgb_model
    
    def train_neonatal_sepsis_model(self, X, y, model_name="Neonatal Sepsis Risk"):
        """Train neonatal sepsis prediction model"""
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=self.random_state, stratify=y
        )
        
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # Handle class imbalance
        scale_pos_weight = (y_train == 0).sum() / max(1, (y_train == 1).sum())
        
        xgb_model = XGBClassifier(
            n_estimators=250,
            max_depth=6,
            learning_rate=0.08,
            scale_pos_weight=scale_pos_weight,
            subsample=0.9,
            random_state=self.random_state
        )
        xgb_model.fit(X_train_scaled, y_train)
        
        y_pred = xgb_model.predict(X_test_scaled)
        y_pred_proba = xgb_model.predict_proba(X_test_scaled)
        
        metrics = self.evaluate_model(y_test, y_pred, y_pred_proba, model_name)
        self.results[model_name] = metrics
        self.models[model_name] = xgb_model
        self.scalers[model_name] = scaler
        
        return metrics, xgb_model
    
    def train_baby_growth_model(self, X, y, model_name="Baby Growth Assessment"):
        """Train baby growth classification model"""
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=self.random_state, stratify=y
        )
        
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        rf_model = RandomForestClassifier(
            n_estimators=150,
            max_depth=10,
            random_state=self.random_state
        )
        rf_model.fit(X_train_scaled, y_train)
        
        y_pred = rf_model.predict(X_test_scaled)
        y_pred_proba = rf_model.predict_proba(X_test_scaled)
        
        metrics = self.evaluate_model(y_test, y_pred, y_pred_proba, model_name)
        self.results[model_name] = metrics
        self.models[model_name] = rf_model
        self.scalers[model_name] = scaler
        
        return metrics, rf_model
    
    def get_results_summary(self):
        """Get summary of all model results"""
        df_results = pd.DataFrame(self.results).T
        return df_results.round(4)
    
    def print_results(self):
        """Print detailed results"""
        print("\n" + "="*80)
        print("UMBILICA ML MODELS - TRAINING RESULTS")
        print("="*80 + "\n")
        
        results_df = self.get_results_summary()
        print(results_df.to_string())
        
        print("\n" + "-"*80)
        print(f"Average Accuracy: {results_df['accuracy'].mean():.4f}")
        print(f"Average F1 Score: {results_df['f1'].mean():.4f}")
        print(f"Average Precision: {results_df['precision'].mean():.4f}")
        print(f"Average Recall: {results_df['recall'].mean():.4f}")
        print("-"*80 + "\n")


__all__ = ['ModelTrainer']
