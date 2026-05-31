import os
import json
import pickle
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.tree import DecisionTreeRegressor, DecisionTreeClassifier
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
from sklearn.metrics import r2_score, mean_squared_error, accuracy_score, precision_score, recall_score, f1_score

# Ensure directories exist
os.makedirs("dataset", exist_ok=True)
os.makedirs("models", exist_ok=True)

CSV_PATH = "dataset/student_data.csv"

def generate_synthetic_data(num_samples=1000):
    """
    Generates a realistic synthetic dataset representing student academic profiles.
    """
    print(f"Generating synthetic dataset with {num_samples} records...")
    np.random.seed(42)

    # Features
    study_hours = np.random.uniform(1.0, 10.0, num_samples)          # 1 to 10 hours
    attendance = np.random.uniform(50.0, 100.0, num_samples)         # 50% to 100%
    sleep_hours = np.random.uniform(4.0, 10.0, num_samples)          # 4 to 10 hours
    previous_score = np.random.uniform(30.0, 100.0, num_samples)     # 30 to 100
    assignment_completion = np.random.uniform(0.0, 100.0, num_samples) # 0 to 100%
    internet_usage = np.random.uniform(1.0, 8.0, num_samples)        # 1 to 8 hours
    extracurricular = np.random.choice([0, 1], size=num_samples, p=[0.6, 0.4]) # 0 or 1

    # Base relationship equation with some noise to represent real-life complexity
    # Positive weights: Previous score, Attendance, Study hours, Assignment completion, Sleep
    # Negative weights: High Internet usage
    # Small positive weight: Extracurricular activities
    noise = np.random.normal(0, 4, num_samples)
    
    final_score = (
        0.30 * previous_score +
        0.25 * attendance +
        0.20 * (study_hours * 10) +
        0.15 * assignment_completion +
        0.05 * (sleep_hours * 10) -
        0.04 * (internet_usage * 10) +
        2.0 * extracurricular +
        noise
    )

    # Scale final score to fit between 0 and 100
    final_score = np.clip(final_score, 0, 100)

    # Generate classifications
    # Pass status (1 if final score >= 50 else 0)
    pass_status = (final_score >= 50).astype(int)

    # Grades
    grades = []
    for score in final_score:
        if score >= 90:
            grades.append("A")
        elif score >= 80:
            grades.append("B")
        elif score >= 70:
            grades.append("C")
        elif score >= 60:
            grades.append("D")
        else:
            grades.append("F")

    # Construct DataFrame
    df = pd.DataFrame({
        "Study_Hours": np.round(study_hours, 1),
        "Attendance": np.round(attendance, 1),
        "Sleep_Hours": np.round(sleep_hours, 1),
        "Previous_Score": np.round(previous_score, 1),
        "Assignment_Completion": np.round(assignment_completion, 1),
        "Internet_Usage": np.round(internet_usage, 1),
        "Extracurricular": extracurricular,
        "Final_Score": np.round(final_score, 1),
        "Pass_Status": pass_status,
        "Grade": grades
    })

    df.to_csv(CSV_PATH, index=False)
    print(f"Dataset successfully created and saved to {CSV_PATH}")
    return df

def train_and_evaluate(df=None):
    if df is None:
        if os.path.exists(CSV_PATH):
            df = pd.read_csv(CSV_PATH)
        else:
            df = generate_synthetic_data()

    print("\nStarting Machine Learning Pipeline...")

    # Features and Targets
    X = df[["Study_Hours", "Attendance", "Sleep_Hours", "Previous_Score", "Assignment_Completion", "Internet_Usage", "Extracurricular"]]
    y_reg = df["Final_Score"]
    y_clf = df["Pass_Status"]

    # Split dataset
    X_train, X_test, y_train_reg, y_test_reg = train_test_split(X, y_reg, test_size=0.2, random_state=42)
    _, _, y_train_clf, y_test_clf = train_test_split(X, y_clf, test_size=0.2, random_state=42)

    # Feature Scaling
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)

    # Save Scaler
    with open("models/scaler.pkl", "wb") as f:
        pickle.dump(scaler, f)

    # 1. REGRESSION MODELS (Predict Final Score 0-100)
    reg_models = {
        "Linear Regression": LinearRegression(),
        "Decision Tree Regressor": DecisionTreeRegressor(max_depth=5, random_state=42),
        "Random Forest Regressor": RandomForestRegressor(n_estimators=100, max_depth=8, random_state=42)
    }

    reg_results = {}
    best_reg_name = None
    best_reg_r2 = -float("inf")
    best_reg_model = None

    print("\n--- Regression Model Evaluation ---")
    for name, model in reg_models.items():
        model.fit(X_train_scaled, y_train_reg)
        preds = model.predict(X_test_scaled)
        
        r2 = r2_score(y_test_reg, preds)
        mse = mean_squared_error(y_test_reg, preds)
        mae = np.mean(np.abs(y_test_reg - preds))

        reg_results[name] = {
            "r2": round(r2, 4),
            "mse": round(mse, 4),
            "mae": round(mae, 4)
        }
        print(f"{name}: R² = {r2:.4f}, MSE = {mse:.4f}, MAE = {mae:.4f}")

        if r2 > best_reg_r2:
            best_reg_r2 = r2
            best_reg_name = name
            best_reg_model = model

    # Save best regressor
    with open("models/best_regressor.pkl", "wb") as f:
        pickle.dump(best_reg_model, f)
    print(f"Saved Best Regressor: {best_reg_name}")

    # 2. CLASSIFICATION MODELS (Predict Pass/Fail)
    clf_models = {
        "Logistic Regression": LogisticRegression(random_state=42),
        "Decision Tree Classifier": DecisionTreeClassifier(max_depth=5, random_state=42),
        "Random Forest Classifier": RandomForestClassifier(n_estimators=100, max_depth=8, random_state=42)
    }

    clf_results = {}
    best_clf_name = None
    best_clf_acc = -float("inf")
    best_clf_model = None

    print("\n--- Classification Model Evaluation ---")
    for name, model in clf_models.items():
        model.fit(X_train_scaled, y_train_clf)
        preds = model.predict(X_test_scaled)
        
        acc = accuracy_score(y_test_clf, preds)
        prec = precision_score(y_test_clf, preds, zero_division=0)
        rec = recall_score(y_test_clf, preds, zero_division=0)
        f1 = f1_score(y_test_clf, preds, zero_division=0)

        clf_results[name] = {
            "accuracy": round(acc, 4),
            "precision": round(prec, 4),
            "recall": round(rec, 4),
            "f1_score": round(f1, 4)
        }
        print(f"{name}: Accuracy = {acc:.4f}, Precision = {prec:.4f}, Recall = {rec:.4f}, F1 = {f1:.4f}")

        if acc > best_clf_acc:
            best_clf_acc = acc
            best_clf_name = name
            best_clf_model = model

    # Save best classifier
    with open("models/best_classifier.pkl", "wb") as f:
        pickle.dump(best_clf_model, f)
    print(f"Saved Best Classifier: {best_clf_name}")

    # 3. FEATURE IMPORTANCE (Using best Random Forest Regressor/Classifier)
    # Let's extract importances from Random Forest Regressor
    rf_reg = reg_models["Random Forest Regressor"]
    feature_names = list(X.columns)
    importances = rf_reg.feature_importances_
    
    feature_importance_list = [
        {"feature": feat, "importance": round(imp, 4)}
        for feat, imp in sorted(zip(feature_names, importances), key=lambda x: x[1], reverse=True)
    ]

    # Calculate correlation matrix for the correlation heatmap
    correlation_matrix = df[["Study_Hours", "Attendance", "Sleep_Hours", "Previous_Score", "Assignment_Completion", "Internet_Usage", "Extracurricular", "Final_Score"]].corr().round(2).to_dict()

    # Save metadata for dashboard visualization
    metadata = {
        "regression_results": reg_results,
        "classification_results": clf_results,
        "best_regressor": best_reg_name,
        "best_classifier": best_clf_name,
        "feature_importance": feature_importance_list,
        "correlation_matrix": correlation_matrix,
        "total_records": len(df)
    }

    with open("models/model_metrics.json", "w") as f:
        json.dump(metadata, f, indent=4)
    print("Successfully saved training metrics and visualizations metadata to models/model_metrics.json!")

if __name__ == "__main__":
    # Generate data if not exists, then train
    train_and_evaluate()
