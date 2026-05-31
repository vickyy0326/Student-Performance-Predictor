# Student Performance Predictor - AI Analytics Portal

A full-stack, machine-learning-powered educational web application designed to analyze academic progress, study discipline, and lifestyle parameters to forecast student performance, map final grades, estimate pass/fail margins, and generate structured personalized recovery reports.

---

## 🌟 Key Features

1. **Dual Machine Learning Pipelines**: Fits multiple regressors (Linear Regression, Decision Tree, Random Forest) and classifiers (Logistic Regression, Decision Tree Classifier, Random Forest Classifier). Chooses the best performing fit dynamically.
2. **Glassmorphic Interactive Dashboard**: Highly responsive analytics platform using Recharts for visual scatter plots, correlation coefficient lists, and feature predictive importances.
3. **Dynamic Custom CSV Upload**: Admins can upload custom CSV datasets in real-time, automatically triggering background retraining of all ML models.
4. **Interactive Multi-Step sliding Predictor**: Live adjustments of study hours, sleep times, attendance levels, and scores, generating live warning flags.
5. **Secure Authentication & SQLite Logs**: Password encryptions handled securely via bcrypt with prediction logs, student leaderboards, and user history tracking.
6. **High-Fidelity PDF Reports**: Fully downloadable custom reports integrating student details, ML grade metrics, customized advice, and recommendations.

---

## 💻 Tech Stack

### Frontend
- **React.js (Vite)**
- **Tailwind CSS** (Glassmorphic modern design style)
- **Framer Motion** (Smooth micro-animations)
- **Recharts** (Visual analytics)
- **jsPDF & html2canvas** (PDF generation)

### Backend
- **Python Flask**
- **SQLite3** (Session details, predictions logs, student rankings)
- **Bcrypt** (Secure password hashing)

### Machine Learning
- **Scikit-Learn**
- **Pandas & NumPy**

---

## 📂 Repository Layout

```
Student Performance Predictor/
├── backend/
│   ├── app.py                  # Flask API entry point
│   ├── database.py             # SQLite schemas & SQL queries
│   ├── train_model.py          # Machine learning pipeline training script
│   ├── requirements.txt        # Backend dependencies list
│   ├── dataset/
│   │   └── student_data.csv    # Synthetic academic records
│   └── models/
│       ├── best_regressor.pkl  # Serialized best regressor (Linear Regression)
│       ├── best_classifier.pkl # Serialized best classifier (Logistic Regression)
│       ├── scaler.pkl          # Serialized standard feature scaler
│       └── model_metrics.json  # Pre-compiled analytic statistics
├── frontend/
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── StatCard.jsx
│   │   │   └── ThemeToggle.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── PredictionForm.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── About.jsx
│   │   │   └── Contact.jsx
│   │   └── utils/
│   │       └── api.js
└── README.md
```

---

## ⚙️ Installation & Running Locally

Ensure you have **Python 3.8+** and **Node.js 16+** installed on your operating system.

### Step 1: Set up Backend Web API

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment:
   ```bash
   python -m venv venv
   ```
3. Activate the virtual environment:
   - **Windows PowerShell**:
     ```powershell
     .\venv\Scripts\Activate.ps1
     ```
   - **macOS/Linux**:
     ```bash
     source venv/bin/activate
     ```
4. Install all backend python packages:
   ```bash
   pip install -r requirements.txt
   ```
5. Run the model training pipeline to initialize models & dataset:
   ```bash
   python train_model.py
   ```
6. Start the Flask server:
   ```bash
   python app.py
   ```
   *The backend will boot on `http://localhost:5000`.*

---

### Step 2: Set up React Frontend

1. Open a new terminal window and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install node dependencies:
   ```bash
   npm install
   ```
3. Boot up the Vite dev server:
   ```bash
   npm run dev
   ```
   *The client will boot on `http://localhost:5173` (or similar).*

---

## 📈 ML Algorithms & Science Context

- **Linear / Logistic Regressions**: Fits least-squares or sigmoid boundaries, exposing clear baseline weights (Study hours, screen time, presence) which helps examine standard weights influences.
- **Decision Trees**: Splits parameter dimensions recursively at maximum variance partitions to target homogeneous leaf categories.
- **Random Forest Bagging**: Fits clusters of random decision branches to compute averaged forecasts, providing high generalization and excellent outlier resilience.

---

## 🚀 Deployment Support

- **Frontend**: Perfect for **Vercel** or **Netlify** deployments. Build the production folder via `npm run build` and connect your git branch.
- **Backend & Database**: Ready for **Render** or **Railway**. Since it uses a standard SQLite file database, it boots immediately with minimal parameters. Set `PYTHON_VERSION` to standard `3.10` or above.
