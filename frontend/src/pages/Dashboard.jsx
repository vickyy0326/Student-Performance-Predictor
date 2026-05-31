import React, { useState, useEffect } from "react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line, ScatterChart, Scatter, ZAxis
} from "recharts";
import { 
  LayoutDashboard, Database, Trophy, UploadCloud, RefreshCw, AlertCircle, CheckCircle,
  TrendingUp, Users, Percent, Award, FileSpreadsheet, Eye
} from "lucide-react";
import { api } from "../utils/api";
import StatCard from "../components/StatCard";

export default function Dashboard({ user }) {
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [analytics, setAnalytics] = useState(null);
  const [history, setHistory] = useState([]);
  const [rankings, setRankings] = useState([]);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError("");
    try {
      const analyticRes = await api.getAnalytics();
      setAnalytics(analyticRes.analytics);

      const historyRes = await api.getHistory(user?.role === "student" ? user.user_id : null);
      setHistory(historyRes.history);

      const rankRes = await api.getRankings();
      setRankings(rankRes.rankings);
    } catch (err) {
      setError(err.message || "Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setError("");
    setSuccess("");
    try {
      const response = await api.uploadCsv(file);
      setSuccess("Dataset uploaded successfully! Backend ML models retrained and updated.");
      setAnalytics(response.analytics);
      // Refresh rankings and history logs
      const rankRes = await api.getRankings();
      setRankings(rankRes.rankings);
    } catch (err) {
      setError(err.message || "Failed to upload and retrain. Please match the expected columns.");
    } finally {
      setUploading(false);
    }
  };

  const handleDownloadTemplate = () => {
    const csvContent = 
      "Study_Hours,Attendance,Sleep_Hours,Previous_Score,Assignment_Completion,Internet_Usage,Extracurricular,Final_Score\n" +
      "8.5,92.0,7.5,85.0,90.0,2.5,1,88.4\n" +
      "5.0,76.0,6.5,58.0,70.0,4.5,0,62.1\n" +
      "3.0,65.0,5.0,40.0,55.0,6.0,0,48.5\n" +
      "9.0,96.0,8.0,92.0,98.0,1.5,1,95.3\n" +
      "6.5,84.0,7.0,75.0,82.0,3.5,1,77.2\n";
      
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "student_data_template.csv");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-3">
        <RefreshCw className="h-8 w-8 text-indigo-600 animate-spin" />
        <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold">
          Compiling model metrics & student logs...
        </p>
      </div>
    );
  }

  // Formatting data for Recharts
  const modelAccuracyData = analytics ? [
    {
      name: "Linear Reg / Logistic Reg",
      Regression_R2: analytics.regression_results["Linear Regression"]?.r2 * 100 || 0,
      Classification_Accuracy: analytics.classification_results["Logistic Regression"]?.accuracy * 100 || 0,
    },
    {
      name: "Decision Tree",
      Regression_R2: analytics.regression_results["Decision Tree Regressor"]?.r2 * 100 || 0,
      Classification_Accuracy: analytics.classification_results["Decision Tree Classifier"]?.accuracy * 100 || 0,
    },
    {
      name: "Random Forest",
      Regression_R2: analytics.regression_results["Random Forest Regressor"]?.r2 * 100 || 0,
      Classification_Accuracy: analytics.classification_results["Random Forest Classifier"]?.accuracy * 100 || 0,
    }
  ] : [];

  // Formatting feature importance
  const featureImportanceData = analytics ? analytics.feature_importance.map(item => ({
    name: item.feature.replace("_", " "),
    Importance: Math.round(item.importance * 100)
  })) : [];

  // Scatter plot data for attendance vs marks
  const scatterData = history.map(h => ({
    attendance: h.attendance,
    score: h.predicted_score,
    name: h.student_name
  }));

  // Correlation heatmap summary formatting
  const corrData = [];
  if (analytics?.correlation_matrix) {
    const matrix = analytics.correlation_matrix;
    Object.keys(matrix).forEach((key) => {
      // Look at correlation with Final_Score specifically
      if (key !== "Final_Score") {
        corrData.push({
          Feature: key.replace("_", " "),
          Correlation: matrix[key]["Final_Score"]
        });
      }
    });
    // Sort by correlation strength
    corrData.sort((a, b) => b.Correlation - a.Correlation);
  }

  return (
    <div className="space-y-8 text-left max-w-7xl mx-auto">
      {/* Header & Retrain Trigger */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
            Analytics & Predictions Center
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
            Review detailed metrics comparing algorithms and inspect registered students.
          </p>
        </div>

        {/* Actions panel */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Download CSV Template */}
          <button
            onClick={handleDownloadTemplate}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/30 text-slate-700 dark:text-slate-350 text-xs font-bold hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-all duration-200 shadow-sm flex items-center space-x-2 cursor-pointer"
          >
            <FileSpreadsheet className="h-4.5 w-4.5 text-indigo-500" />
            <span>Download CSV Template</span>
          </button>

          {/* CSV Upload (Admin or generic upload support) */}
          <div className="relative">
            <label className="btn-gradient px-4 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 cursor-pointer shadow-sm">
              {uploading ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <UploadCloud className="h-4 w-4" />
              )}
              <span>{uploading ? "Retraining ML Pipeline..." : "Upload CSV & Retrain"}</span>
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-200/50 dark:border-rose-900/30 text-rose-600 dark:text-rose-400 text-xs flex items-center space-x-2">
          <AlertCircle className="h-4.5 w-4.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {success && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-xs flex items-center space-x-2">
          <CheckCircle className="h-4.5 w-4.5 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* Stat Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Predictions"
          value={analytics?.active_summary.total_predictions || 0}
          icon={Users}
          description="Predictions logged in history"
          trend="+8%"
        />
        <StatCard
          title="Average Projected Score"
          value={analytics?.active_summary.average_score ? `${analytics.active_summary.average_score}%` : "0.0%"}
          icon={TrendingUp}
          description="Average score of predictions"
          trend="+2.1%"
        />
        <StatCard
          title="Avg Projected Attendance"
          value={analytics?.active_summary.average_attendance ? `${analytics.active_summary.average_attendance}%` : "0.0%"}
          icon={Percent}
          description="Average student attendance"
        />
        <StatCard
          title="Pass Probability Average"
          value={analytics?.active_summary.pass_percentage ? `${analytics.active_summary.pass_percentage}%` : "0.0%"}
          icon={Award}
          description="Proportion of passing students"
          trendType={analytics?.active_summary.pass_percentage >= 50 ? "success" : "danger"}
        />
      </div>

      {/* Primary ML and Analytics Graphs Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Model Accuracy Comparison Card */}
        <div className="glass-card p-6 border-slate-200/50 dark:border-slate-800/30 space-y-4">
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
              Model Evaluation & Performance Comparison
            </h3>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
              Compares regressors (R² Score) and classifiers (Accuracy Score) on the test split.
            </p>
          </div>
          <div className="h-72 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={modelAccuracyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="#888" tickLine={false} />
                <YAxis unit="%" stroke="#888" tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    background: "rgba(15, 23, 42, 0.95)", 
                    border: "none", 
                    borderRadius: "8px",
                    color: "#fff"
                  }} 
                />
                <Legend />
                <Bar dataKey="Regression_R2" name="Regression R² %" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Classification_Accuracy" name="Classifier Accuracy %" fill="#06b6d4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Feature Importance Card */}
        <div className="glass-card p-6 border-slate-200/50 dark:border-slate-800/30 space-y-4">
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
              Machine Learning Feature Importance
            </h3>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
              Reflects the predictive weight of parameters derived from Random Forest evaluations.
            </p>
          </div>
          <div className="h-72 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={featureImportanceData}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis type="number" unit="%" stroke="#888" tickLine={false} />
                <YAxis type="category" dataKey="name" stroke="#888" tickLine={false} width={120} />
                <Tooltip 
                  contentStyle={{ 
                    background: "rgba(15, 23, 42, 0.95)", 
                    border: "none", 
                    borderRadius: "8px",
                    color: "#fff"
                  }} 
                />
                <Bar dataKey="Importance" name="Influence Strength" fill="#6366f1" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Secondary Graphs: Scatter Plot & Heatmap Weights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Attendance vs Predicted Marks */}
        <div className="glass-card p-6 border-slate-200/50 dark:border-slate-800/30 space-y-4 lg:col-span-2">
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
              Attendance vs. Predicted Score Correlation
            </h3>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
              Scatter mapping of historical student predictions, comparing class presence to final outputs.
            </p>
          </div>
          <div className="h-64 w-full text-xs">
            {scatterData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: -10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis type="number" dataKey="attendance" name="Attendance" unit="%" stroke="#888" tickLine={false} />
                  <YAxis type="number" dataKey="score" name="Final Score" unit="%" stroke="#888" tickLine={false} />
                  <ZAxis type="category" dataKey="name" name="Student" />
                  <Tooltip 
                    cursor={{ strokeDasharray: '3 3' }} 
                    contentStyle={{ 
                      background: "rgba(15, 23, 42, 0.95)", 
                      border: "none", 
                      borderRadius: "8px",
                      color: "#fff"
                    }} 
                  />
                  <Scatter name="Students" data={scatterData} fill="#3b82f6" />
                </ScatterChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400 text-xs">
                No logs logged. Submit predictions first.
              </div>
            )}
          </div>
        </div>

        {/* Feature Correlation Grid */}
        <div className="glass-card p-6 border-slate-200/50 dark:border-slate-800/30 space-y-4">
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
              Linear Correlation weights (w.r.t Score)
            </h3>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
              Mathematically denotes weight influences (+1.0 to -1.0) on score predictions.
            </p>
          </div>
          <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
            {corrData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs p-2 rounded-xl bg-slate-50/50 dark:bg-slate-900/30 border border-slate-200/20 dark:border-slate-800/10">
                <span className="font-medium text-slate-600 dark:text-slate-400">
                  {item.Feature}
                </span>
                <div className="flex items-center space-x-2">
                  {/* Visual mini bar */}
                  <div className="w-16 bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${item.Correlation >= 0 ? "bg-indigo-500" : "bg-rose-500"}`}
                      style={{ width: `${Math.abs(item.Correlation) * 100}%` }}
                    ></div>
                  </div>
                  <span className={`font-bold shrink-0 ${item.Correlation >= 0 ? "text-indigo-600 dark:text-indigo-400" : "text-rose-500"}`}>
                    {item.Correlation >= 0 ? `+${item.Correlation}` : item.Correlation}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Rankings Leaderboard & Prediction History Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Rankings leaderboard */}
        <div className="lg:col-span-5 glass-card p-6 border-slate-200/50 dark:border-slate-800/30 space-y-4">
          <div className="flex items-center space-x-2">
            <Trophy className="h-5 w-5 text-amber-500 animate-bounce" />
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
              Predicted Student Rankings
            </h3>
          </div>
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/40 dark:border-slate-800/20 text-slate-400 uppercase tracking-wider font-semibold">
                  <th className="py-2.5">Rank</th>
                  <th>Student</th>
                  <th>Score</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/20 dark:divide-slate-800/10">
                {rankings.slice(0, 10).map((rank, i) => (
                  <tr key={i} className="hover:bg-slate-100/30 dark:hover:bg-slate-800/20 transition-all duration-150">
                    <td className="py-3.5 font-bold text-indigo-650 dark:text-indigo-400">
                      #{rank.rank}
                    </td>
                    <td className="font-bold text-slate-850 dark:text-slate-200">
                      {rank.student_name}
                    </td>
                    <td className="font-semibold text-slate-700 dark:text-slate-350">
                      {rank.score}%
                    </td>
                    <td>
                      <span className={`px-2 py-0.5 font-bold rounded text-[10px] ${
                        rank.grade === "A" ? "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400" :
                        rank.grade === "B" ? "bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400" :
                        rank.grade === "C" ? "bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400" :
                        rank.grade === "D" ? "bg-orange-50 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400" :
                        "bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400"
                      }`}>
                        {rank.grade}
                      </span>
                    </td>
                  </tr>
                ))}
                {rankings.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center text-slate-450 py-4">No rankings computed yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Prediction History List */}
        <div className="lg:col-span-7 glass-card p-6 border-slate-200/50 dark:border-slate-800/30 space-y-4">
          <div className="flex items-center space-x-2">
            <FileSpreadsheet className="h-5 w-5 text-indigo-500" />
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
              Logged Performance History
            </h3>
          </div>
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/40 dark:border-slate-800/20 text-slate-400 uppercase tracking-wider font-semibold">
                  <th className="py-2.5">Student</th>
                  <th>Attendance</th>
                  <th>Study hrs</th>
                  <th>Pred Score</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/20 dark:divide-slate-800/10">
                {history.slice(0, 10).map((row, i) => (
                  <tr key={i} className="hover:bg-slate-100/30 dark:hover:bg-slate-800/20 transition-all duration-150">
                    <td className="py-3.5 font-bold text-slate-850 dark:text-slate-200">
                      {row.student_name}
                    </td>
                    <td className="font-semibold text-slate-600 dark:text-slate-400">
                      {row.attendance}%
                    </td>
                    <td className="font-semibold text-slate-650 dark:text-slate-450">
                      {row.study_hours} hrs/day
                    </td>
                    <td className="font-bold text-indigo-650 dark:text-indigo-400">
                      {row.predicted_score.toFixed(1)}%
                    </td>
                    <td>
                      <span className={`px-2 py-0.5 font-bold rounded text-[10px] ${
                        row.predicted_grade === "A" ? "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400" :
                        row.predicted_grade === "B" ? "bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400" :
                        row.predicted_grade === "C" ? "bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400" :
                        row.predicted_grade === "D" ? "bg-orange-50 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400" :
                        "bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400"
                      }`}>
                        {row.predicted_grade}
                      </span>
                    </td>
                  </tr>
                ))}
                {history.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center text-slate-450 py-4">No logged history.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
