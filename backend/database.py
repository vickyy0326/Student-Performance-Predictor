import os
import sqlite3
import bcrypt

DATABASE_PATH = "student_predictor.db"

def get_db_connection():
    conn = sqlite3.connect(DATABASE_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    """
    Initializes the SQLite database schema if tables do not exist.
    """
    conn = get_db_connection()
    cursor = conn.cursor()

    # Create Users Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            role TEXT NOT NULL DEFAULT 'student'
        )
    """)

    # Create Predictions Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS predictions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            student_name TEXT NOT NULL,
            study_hours REAL NOT NULL,
            attendance REAL NOT NULL,
            sleep_hours REAL NOT NULL,
            previous_score REAL NOT NULL,
            assignment_completion REAL NOT NULL,
            internet_usage REAL NOT NULL,
            extracurricular INTEGER NOT NULL,
            predicted_score REAL NOT NULL,
            predicted_grade TEXT NOT NULL,
            pass_probability REAL NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    """)

    # Create a default admin user if none exists
    cursor.execute("SELECT * FROM users WHERE role = 'admin'")
    admin = cursor.fetchone()
    if not admin:
        hashed_pw = bcrypt.hashpw("admin123".encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
        cursor.execute(
            "INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)",
            ("admin", "admin@predictor.com", hashed_pw, "admin")
        )
        print("Default admin created: admin / admin123")

    conn.commit()
    conn.close()
    print("SQLite Database initialized successfully.")

# --- Authentication Helpers ---

def register_user(username, email, password, role="student"):
    """
    Registers a new student or admin. Hashes the password with bcrypt.
    """
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        hashed_pw = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
        cursor.execute(
            "INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)",
            (username, email, hashed_pw, role)
        )
        conn.commit()
        user_id = cursor.lastrowid
        return {"success": True, "user_id": user_id, "username": username, "email": email, "role": role}
    except sqlite3.IntegrityError as e:
        return {"success": False, "message": "Username or Email already exists."}
    finally:
        conn.close()

def authenticate_user(username_or_email, password):
    """
    Authenticates a user by matching username/email and checking password hash.
    """
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "SELECT * FROM users WHERE username = ? OR email = ?",
        (username_or_email, username_or_email)
    )
    user = cursor.fetchone()
    conn.close()

    if user and bcrypt.checkpw(password.encode('utf-8'), user["password_hash"].encode('utf-8')):
        return {
            "success": True,
            "user_id": user["id"],
            "username": user["username"],
            "email": user["email"],
            "role": user["role"]
        }
    return {"success": False, "message": "Invalid username/email or password."}

# --- Prediction Helpers ---

def log_prediction(user_id, student_name, study_hours, attendance, sleep_hours, previous_score, 
                   assignment_completion, internet_usage, extracurricular, predicted_score, 
                   predicted_grade, pass_probability):
    """
    Logs a completed prediction to the database history.
    """
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO predictions (
            user_id, student_name, study_hours, attendance, sleep_hours, previous_score,
            assignment_completion, internet_usage, extracurricular, predicted_score,
            predicted_grade, pass_probability
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        user_id, student_name, study_hours, attendance, sleep_hours, previous_score,
        assignment_completion, internet_usage, extracurricular, predicted_score,
        predicted_grade, pass_probability
    ))
    conn.commit()
    prediction_id = cursor.lastrowid
    conn.close()
    return prediction_id

def get_prediction_history(user_id=None, limit=100):
    """
    Retrieves logged prediction history. If user_id is provided, filters for that specific user.
    """
    conn = get_db_connection()
    cursor = conn.cursor()
    if user_id:
        cursor.execute(
            "SELECT * FROM predictions WHERE user_id = ? ORDER BY created_at DESC LIMIT ?",
            (user_id, limit)
        )
    else:
        cursor.execute(
            "SELECT * FROM predictions ORDER BY created_at DESC LIMIT ?",
            (limit,)
        )
    rows = cursor.fetchall()
    conn.close()
    
    return [dict(row) for row in rows]

def get_student_rankings():
    """
    Generates a leaderboard ranking of students based on their predicted scores.
    """
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT student_name, MAX(predicted_score) as top_score, MAX(attendance) as max_attendance, 
               MAX(study_hours) as max_study, predicted_grade, pass_probability, MAX(created_at) as last_pred
        FROM predictions
        GROUP BY student_name
        ORDER BY top_score DESC
    """)
    rows = cursor.fetchall()
    conn.close()
    
    rankings = []
    for idx, row in enumerate(rows, start=1):
        rankings.append({
            "rank": idx,
            "student_name": row["student_name"],
            "score": round(row["top_score"], 1),
            "grade": row["predicted_grade"],
            "pass_probability": round(row["pass_probability"] * 100, 1),
            "attendance": round(row["max_attendance"], 1),
            "study_hours": round(row["max_study"], 1)
        })
    return rankings
