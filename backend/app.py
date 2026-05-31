import os
import json
import pickle
import numpy as np
import pandas as pd
from flask import Flask, request, jsonify
from flask_cors import CORS
from database import (
    init_db, register_user, authenticate_user, 
    log_prediction, get_prediction_history, get_student_rankings
)
from train_model import train_and_evaluate

app = Flask(__name__)
CORS(app) # Enable Cross-Origin Resource Sharing for React frontend

# Initialize database on startup
init_db()

MODEL_METRICS_PATH = "models/model_metrics.json"
SCALER_PATH = "models/scaler.pkl"
REGRESSOR_PATH = "models/best_regressor.pkl"
CLASSIFIER_PATH = "models/best_classifier.pkl"

def check_and_train_models():
    """
    Ensures that ML models are trained and serialized. Trains them if missing.
    """
    if not (os.path.exists(SCALER_PATH) and os.path.exists(REGRESSOR_PATH) and os.path.exists(CLASSIFIER_PATH)):
        print("Serialized models or scaler not found. Running ML pipeline...")
        train_and_evaluate()

# Ensure models are trained at startup
check_and_train_models()

def generate_recommendations(features):
    """
    Generates dynamic suggestions based on student parameters.
    """
    recs = []
    
    # 1. Attendance Check
    if features["attendance"] < 75.0:
        recs.append({
            "type": "danger",
            "feature": "Attendance",
            "message": "Critical attendance warning! Attendance is below the standard 75% limit. Prioritize attending regular classes to stay on track."
        })
    elif features["attendance"] < 85.0:
        recs.append({
            "type": "warning",
            "feature": "Attendance",
            "message": "Your attendance is moderate. Try to attend a few more lectures to comfortable touch the 90%+ mark."
        })
        
    # 2. Study Hours Check
    if features["study_hours"] < 4.0:
        recs.append({
            "type": "danger",
            "feature": "Study Hours",
            "message": "Increase daily study hours. Standard academic engagement should be at least 4-5 hours per day for consistent performance."
        })
    elif features["study_hours"] < 6.0:
        recs.append({
            "type": "info",
            "feature": "Study Hours",
            "message": "Slightly increase study hours (aim for 6+ hours) to strengthen complex topic revisions."
        })

    # 3. Assignment Completion Check
    if features["assignment_completion"] < 70.0:
        recs.append({
            "type": "danger",
            "feature": "Assignments",
            "message": "Focus on assignment submissions. Missing assignments significantly lowers internal continuous assessment marks."
        })
    elif features["assignment_completion"] < 90.0:
        recs.append({
            "type": "warning",
            "feature": "Assignments",
            "message": "Try to complete all assignments. Even minor omissions drop final internal grades."
        })

    # 4. Sleep Hours Check
    if features["sleep_hours"] < 6.0:
        recs.append({
            "type": "warning",
            "feature": "Sleep Hours",
            "message": "Ensure adequate rest (at least 7 hours). Insufficient sleep severely limits cognitive recall and attention span."
        })

    # 5. Internet / Social Media Usage Check
    if features["internet_usage"] > 5.0:
        recs.append({
            "type": "warning",
            "feature": "Digital Habits",
            "message": "High digital distraction levels. Use productivity lockouts or study timers to keep recreational screen time under control."
        })

    # 6. Previous Score Check
    if features["previous_score"] < 60.0:
        recs.append({
            "type": "danger",
            "feature": "Fundamentals",
            "message": "Build core subject foundations. Leverage tutor office hours or peer discussion groups to clear basic doubts."
        })

    # 7. Extracurricular Check
    if features["extracurricular"] == 0:
        recs.append({
            "type": "info",
            "feature": "Co-curriculars",
            "message": "Consider participating in co-curricular clubs or sports to refresh mental agility and counter academic burnout."
        })

    # General encouragement if everything is green
    if len(recs) == 0:
        recs.append({
            "type": "success",
            "feature": "All Metrics Excellent",
            "message": "Spectacular record! Continue maintaining your outstanding study and lifestyle routines to secure top results."
        })
        
    return recs

def get_ai_advice(score, grade, pass_prob):
    """
    Generates a personalized AI narrative advising the student on their performance.
    """
    if score >= 85:
        return (
            f"Outstanding projections! You are predicted to secure an '{grade}' grade with a stellar "
            f"passing probability of {pass_prob:.1f}%. Your current schedule represents elite academic discipline. "
            f"Recommendation: Engage in advanced student research clubs or mentor junior peers to elevate your leadership profile."
        )
    elif score >= 65:
        return (
            f"Consistent work. The models project a secure passing result ('{grade}' grade) with a confidence level "
            f"of {pass_prob:.1f}%. You are performing reasonably well, but you are well within reach of the elite A-grade tier. "
            f"Action Item: Boosting daily revision sessions by 1.5 hours and finalizing a complete assignment record will create a massive upgrade."
        )
    else:
        return (
            f"Academic Enhancement Recommended. The systems project a lower performance profile ('{grade}' grade) "
            f"with a pass probability of {pass_prob:.1f}%. This is a proactive warning. By structure, increasing class "
            f"attendance to 85%+ and locking down internet distractions immediately can boost your projections by up to 25%."
        )

# --- ROUTES ---

@app.route("/api/auth/register", methods=["POST"])
def api_register():
    data = request.json
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")
    role = data.get("role", "student")

    if not username or not email or not password:
        return jsonify({"success": False, "message": "All fields are required."}), 400

    result = register_user(username, email, password, role)
    if result["success"]:
        return jsonify(result), 201
    return jsonify(result), 400

@app.route("/api/auth/login", methods=["POST"])
def api_login():
    data = request.json
    username_or_email = data.get("username")
    password = data.get("password")

    if not username_or_email or not password:
        return jsonify({"success": False, "message": "All fields are required."}), 400

    result = authenticate_user(username_or_email, password)
    if result["success"]:
        return jsonify(result), 200
    return jsonify(result), 401

@app.route("/api/predict", methods=["POST"])
def api_predict():
    data = request.json
    
    # Inputs
    student_name = data.get("student_name", "Anonymous Student")
    try:
        study_hours = float(data.get("study_hours", 5.0))
        attendance = float(data.get("attendance", 85.0))
        sleep_hours = float(data.get("sleep_hours", 7.0))
        previous_score = float(data.get("previous_score", 70.0))
        assignment_completion = float(data.get("assignment_completion", 80.0))
        internet_usage = float(data.get("internet_usage", 3.0))
        extracurricular = int(data.get("extracurricular", 0))
        user_id = data.get("user_id", None) # Track logged in user
    except (ValueError, TypeError) as e:
        return jsonify({"success": False, "message": "Invalid numeric input data provided."}), 400

    # Ensure models are valid
    check_and_train_models()

    try:
        # Load scaler and models
        with open(SCALER_PATH, "rb") as f:
            scaler = pickle.load(f)
        with open(REGRESSOR_PATH, "rb") as f:
            regressor = pickle.load(f)
        with open(CLASSIFIER_PATH, "rb") as f:
            classifier = pickle.load(f)

        # Prepare inputs for prediction
        input_data = pd.DataFrame([{
            "Study_Hours": study_hours,
            "Attendance": attendance,
            "Sleep_Hours": sleep_hours,
            "Previous_Score": previous_score,
            "Assignment_Completion": assignment_completion,
            "Internet_Usage": internet_usage,
            "Extracurricular": extracurricular
        }])

        input_scaled = scaler.transform(input_data)

        # 1. Regress score (0-100)
        predicted_score = float(regressor.predict(input_scaled)[0])
        predicted_score = max(0.0, min(100.0, predicted_score)) # Clamp

        # 2. Get grade mapping
        if predicted_score >= 90.0:
            predicted_grade = "A"
        elif predicted_score >= 80.0:
            predicted_grade = "B"
        elif predicted_score >= 70.0:
            predicted_grade = "C"
        elif predicted_score >= 60.0:
            predicted_grade = "D"
        else:
            predicted_grade = "F"

        # 3. Classify Pass Probability
        pass_prob = float(classifier.predict_proba(input_scaled)[0][1])

        # Generate custom recommendation & AI advice
        features = {
            "study_hours": study_hours,
            "attendance": attendance,
            "sleep_hours": sleep_hours,
            "previous_score": previous_score,
            "assignment_completion": assignment_completion,
            "internet_usage": internet_usage,
            "extracurricular": extracurricular
        }
        recs = generate_recommendations(features)
        ai_advice = get_ai_advice(predicted_score, predicted_grade, pass_prob * 100)

        # Log prediction into SQLite
        log_prediction(
            user_id=user_id,
            student_name=student_name,
            study_hours=study_hours,
            attendance=attendance,
            sleep_hours=sleep_hours,
            previous_score=previous_score,
            assignment_completion=assignment_completion,
            internet_usage=internet_usage,
            extracurricular=extracurricular,
            predicted_score=predicted_score,
            predicted_grade=predicted_grade,
            pass_probability=pass_prob
        )

        return jsonify({
            "success": True,
            "student_name": student_name,
            "predicted_score": round(predicted_score, 1),
            "predicted_grade": predicted_grade,
            "pass_probability": round(pass_prob * 100, 1),
            "recommendations": recs,
            "ai_advice": ai_advice
        }), 200

    except Exception as e:
        return jsonify({"success": False, "message": f"Prediction failed: {str(e)}"}), 500

@app.route("/api/history", methods=["GET"])
def api_history():
    user_id = request.args.get("user_id", None)
    if user_id:
        try:
            user_id = int(user_id)
        except ValueError:
            return jsonify({"success": False, "message": "Invalid user ID"}), 400
    
    history = get_prediction_history(user_id)
    return jsonify({"success": True, "history": history}), 200

@app.route("/api/rankings", methods=["GET"])
def api_rankings():
    rankings = get_student_rankings()
    return jsonify({"success": True, "rankings": rankings}), 200

@app.route("/api/analytics", methods=["GET"])
def api_analytics():
    """
    Returns pre-calculated ML model metrics, correlation coefficients,
    and history summaries for interactive visualizations.
    """
    check_and_train_models()

    if not os.path.exists(MODEL_METRICS_PATH):
        return jsonify({"success": False, "message": "Analytics metrics data not found."}), 404

    with open(MODEL_METRICS_PATH, "r") as f:
        metrics = json.load(f)

    # Let's enrich it with active prediction statistics
    conn = init_db() # Simply ensure tables exist
    history = get_prediction_history(limit=50)

    # Form summary stats
    if len(history) > 0:
        scores = [h["predicted_score"] for h in history]
        attendances = [h["attendance"] for h in history]
        avg_score = sum(scores) / len(scores)
        avg_attendance = sum(attendances) / len(attendances)
        pass_count = sum(1 for h in history if h["pass_probability"] >= 0.5)
        pass_percentage = (pass_count / len(history)) * 100
    else:
        avg_score = 0.0
        avg_attendance = 0.0
        pass_percentage = 0.0

    metrics["active_summary"] = {
        "total_predictions": len(history),
        "average_score": round(avg_score, 1),
        "average_attendance": round(avg_attendance, 1),
        "pass_percentage": round(pass_percentage, 1)
    }

    return jsonify({"success": True, "analytics": metrics}), 200

@app.route("/api/upload-csv", methods=["POST"])
def api_upload_csv():
    """
    Enables custom CSV datasets to retrain the underlying ML models.
    """
    if "file" not in request.files:
        return jsonify({"success": False, "message": "No file uploaded"}), 400
        
    file = request.files["file"]
    if file.filename == "":
        return jsonify({"success": False, "message": "Empty file name"}), 400

    if not file.filename.endswith(".csv"):
        return jsonify({"success": False, "message": "Only CSV file uploads are supported."}), 400

    try:
        csv_dir = "dataset"
        os.makedirs(csv_dir, exist_ok=True)
        file_path = os.path.join(csv_dir, "student_data.csv")
        file.save(file_path)

        # Validate that essential columns exist
        df = pd.read_csv(file_path)
        required_cols = ["Study_Hours", "Attendance", "Sleep_Hours", "Previous_Score", "Assignment_Completion", "Internet_Usage", "Extracurricular", "Final_Score"]
        
        # Verify columns are present
        missing = [col for col in required_cols if col not in df.columns]
        if missing:
            return jsonify({
                "success": False, 
                "message": f"CSV is missing columns: {', '.join(missing)}. Please match standard schema."
            }), 400

        # Run retraining pipeline
        train_and_evaluate(df)

        with open(MODEL_METRICS_PATH, "r") as f:
            new_metrics = json.load(f)

        return jsonify({
            "success": True,
            "message": "Dataset successfully uploaded and ML models retrained!",
            "analytics": new_metrics
        }), 200

    except Exception as e:
        return jsonify({"success": False, "message": f"CSV upload or retraining failed: {str(e)}"}), 500

if __name__ == "__main__":
    # Standard development server port
    app.run(host="0.0.0.0", port=5000, debug=True)
