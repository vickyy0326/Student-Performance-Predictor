import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BrainCircuit, 
  Download, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  HelpCircle, 
  Clock, 
  GraduationCap, 
  Award, 
  Search, 
  Moon, 
  Wifi, 
  Sparkles,
  RefreshCw
} from "lucide-react";
import { api } from "../utils/api";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function PredictionForm({ user }) {
  const [formData, setFormData] = useState({
    student_name: user ? user.username : "",
    study_hours: 5.0,
    attendance: 85.0,
    sleep_hours: 7.0,
    previous_score: 75.0,
    assignment_completion: 85.0,
    internet_usage: 3.0,
    extracurricular: 0
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleSliderChange = (name, val) => {
    setFormData({ ...formData, [name]: parseFloat(val) });
    if (result) setResult(null); // Clear previous results on adjustment
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (result) setResult(null);
  };

  const handleRadioChange = (val) => {
    setFormData({ ...formData, extracurricular: parseInt(val) });
    if (result) setResult(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.student_name.trim()) {
      setError("Please enter a student name.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const payload = {
        ...formData,
        user_id: user ? user.user_id : null
      };
      const data = await api.predict(payload);
      setResult(data);
    } catch (err) {
      setError(err.message || "ML Inference pipeline failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    const reportElement = document.getElementById("prediction-report-card");
    if (!reportElement) return;

    // Temporarily apply white background and shadow for the capture to look crisp in the PDF
    const originalStyle = reportElement.style.cssText;
    reportElement.style.background = "#ffffff";
    reportElement.style.color = "#000000";
    reportElement.style.borderRadius = "0px";
    reportElement.style.padding = "24px";

    html2canvas(reportElement, { scale: 2, useCORS: true }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210; // A4 page width in mm
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      // Restore original CSS styles
      reportElement.style.cssText = originalStyle;

      pdf.save(`EduPredict_Report_${formData.student_name.replace(/\s+/g, "_")}.pdf`);
    });
  };

  // Helper colors for recommendations
  const getRecIconColor = (type) => {
    switch (type) {
      case "danger":
        return "text-rose-500 bg-rose-50 dark:bg-rose-950/20";
      case "warning":
        return "text-amber-500 bg-amber-50 dark:bg-amber-950/20";
      case "info":
        return "text-sky-500 bg-sky-50 dark:bg-sky-950/20";
      default:
        return "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20";
    }
  };

  return (
    <div className="space-y-8 text-left max-w-6xl mx-auto">
      {/* Introduction */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
          Performance Predictor
        </h2>
        <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
          Input student habits and test attributes below to test predictions against our active random forest regressions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sliders and fields card */}
        <div className="lg:col-span-7 glass-card p-6 md:p-8 border-slate-200/50 dark:border-slate-800/30 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Student Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Student Full Name
              </label>
              <input
                type="text"
                name="student_name"
                value={formData.student_name}
                onChange={handleInputChange}
                placeholder="Enter Student Name"
                className="w-full px-4 py-3 bg-white/40 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200"
              />
            </div>

            {/* Slider Parameters Group */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Study Hours */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Study Hours / Day</span>
                  </span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded-md">
                    {formData.study_hours.toFixed(1)} hrs
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.5"
                  value={formData.study_hours}
                  onChange={(e) => handleSliderChange("study_hours", e.target.value)}
                  className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none"
                />
                {formData.study_hours < 4 && (
                  <span className="text-[10px] text-rose-500 font-semibold flex items-center space-x-1">
                    <AlertTriangle className="h-3 w-3" />
                    <span>Below optimal study hours</span>
                  </span>
                )}
              </div>

              {/* Attendance */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
                    <Award className="h-3.5 w-3.5" />
                    <span>Class Attendance</span>
                  </span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded-md">
                    {formData.attendance.toFixed(1)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100"
                  step="1.0"
                  value={formData.attendance}
                  onChange={(e) => handleSliderChange("attendance", e.target.value)}
                  className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none"
                />
                {formData.attendance < 75 && (
                  <span className="text-[10px] text-rose-500 font-semibold flex items-center space-x-1">
                    <AlertTriangle className="h-3 w-3" />
                    <span>Critical attendance warning (&lt;75%)</span>
                  </span>
                )}
              </div>

              {/* Sleep Hours */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
                    <Moon className="h-3.5 w-3.5" />
                    <span>Sleep Hours / Night</span>
                  </span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded-md">
                    {formData.sleep_hours.toFixed(1)} hrs
                  </span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="10"
                  step="0.5"
                  value={formData.sleep_hours}
                  onChange={(e) => handleSliderChange("sleep_hours", e.target.value)}
                  className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none"
                />
                {formData.sleep_hours < 6 && (
                  <span className="text-[10px] text-amber-500 font-semibold flex items-center space-x-1">
                    <AlertTriangle className="h-3 w-3" />
                    <span>Optimal recovery requires at least 6-7 hours</span>
                  </span>
                )}
              </div>

              {/* Previous Score */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>Previous Exam Marks</span>
                  </span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded-md">
                    {formData.previous_score.toFixed(1)} / 100
                  </span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="100"
                  step="1.0"
                  value={formData.previous_score}
                  onChange={(e) => handleSliderChange("previous_score", e.target.value)}
                  className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none"
                />
              </div>

              {/* Assignment Completion */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
                    <Award className="h-3.5 w-3.5" />
                    <span>Assignment Submissions</span>
                  </span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded-md">
                    {formData.assignment_completion.toFixed(1)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1.0"
                  value={formData.assignment_completion}
                  onChange={(e) => handleSliderChange("assignment_completion", e.target.value)}
                  className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none"
                />
              </div>

              {/* Internet Usage */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
                    <Wifi className="h-3.5 w-3.5" />
                    <span>Digital Screen Time / Day</span>
                  </span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded-md">
                    {formData.internet_usage.toFixed(1)} hrs
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="8"
                  step="0.5"
                  value={formData.internet_usage}
                  onChange={(e) => handleSliderChange("internet_usage", e.target.value)}
                  className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none"
                />
                {formData.internet_usage > 5 && (
                  <span className="text-[10px] text-amber-500 font-semibold flex items-center space-x-1">
                    <AlertTriangle className="h-3 w-3" />
                    <span>High screen time might limit revisions</span>
                  </span>
                )}
              </div>

            </div>

            {/* Extracurriculars Radio */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Extracurricular Co-curricular Involvement
              </label>
              <div className="flex space-x-4">
                {[
                  { label: "Active Involvement", value: 1 },
                  { label: "No Active Clubs", value: 0 }
                ].map((item) => (
                  <label
                    key={item.value}
                    onClick={() => handleRadioChange(item.value)}
                    className={`flex-1 flex items-center justify-between p-3.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all duration-200 ${
                      formData.extracurricular === item.value
                        ? "border-indigo-600 bg-indigo-50/40 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400"
                        : "border-slate-200 dark:border-slate-800 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-400"
                    }`}
                  >
                    <span>{item.label}</span>
                    <input
                      type="radio"
                      name="extracurricular"
                      checked={formData.extracurricular === item.value}
                      readOnly
                      className="hidden"
                    />
                    <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                      formData.extracurricular === item.value ? "border-indigo-600" : "border-slate-400"
                    }`}>
                      {formData.extracurricular === item.value && (
                        <div className="h-2.5 w-2.5 rounded-full bg-indigo-600"></div>
                      )}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-gradient py-4 rounded-xl flex items-center justify-center space-x-2.5 font-bold shadow-lg disabled:opacity-50 transition-all duration-200"
            >
              {loading ? (
                <>
                  <RefreshCw className="h-5 w-5 animate-spin" />
                  <span>Analyzing parameters through ML models...</span>
                </>
              ) : (
                <>
                  <BrainCircuit className="h-5 w-5" />
                  <span>Execute Prediction Model</span>
                </>
              )}
            </button>
          </form>
          {error && <p className="text-rose-500 text-xs mt-2 font-bold">{error}</p>}
        </div>

        {/* Prediction results view */}
        <div className="lg:col-span-5 space-y-6">
          <AnimatePresence mode="wait">
            {result ? (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Result card downloadable */}
                <div
                  id="prediction-report-card"
                  className="glass-card p-6 md:p-8 border-slate-200/50 dark:border-slate-800/30 text-left space-y-6 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-indigo-600/10 dark:bg-indigo-400/10 rounded-full blur-2xl"></div>

                  {/* Document Header */}
                  <div className="flex justify-between items-start border-b border-slate-200/40 dark:border-slate-800/20 pb-4">
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-100 text-lg">
                        Performance Projection
                      </h4>
                      <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 mt-0.5">
                        Generated by Random Forest Regressor & Logistic Classification
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/40 rounded">
                      Official Report
                    </span>
                  </div>

                  {/* Student Details metadata */}
                  <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs bg-slate-50/60 dark:bg-slate-900/30 p-3.5 rounded-xl border border-slate-200/30 dark:border-slate-800/10">
                    <div>
                      <span className="text-slate-400 dark:text-slate-500 font-medium">Student Name:</span>
                      <p className="font-bold text-slate-800 dark:text-slate-200">{result.student_name}</p>
                    </div>
                    <div>
                      <span className="text-slate-400 dark:text-slate-500 font-medium">Extracurriculars:</span>
                      <p className="font-bold text-slate-800 dark:text-slate-200">
                        {formData.extracurricular === 1 ? "Active" : "None"}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-400 dark:text-slate-500 font-medium">Study Habits:</span>
                      <p className="font-bold text-slate-800 dark:text-slate-200">{formData.study_hours.toFixed(1)} hrs/day</p>
                    </div>
                    <div>
                      <span className="text-slate-400 dark:text-slate-500 font-medium">Attendance Record:</span>
                      <p className="font-bold text-slate-800 dark:text-slate-200">{formData.attendance.toFixed(1)}%</p>
                    </div>
                  </div>

                  {/* Predictions Grid */}
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-3.5 bg-gradient-to-br from-violet-500/5 to-indigo-500/5 dark:from-violet-500/10 dark:to-indigo-500/10 rounded-2xl border border-violet-100 dark:border-violet-900/20">
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider font-bold">Predicted Score</span>
                      <h4 className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mt-1">{result.predicted_score}</h4>
                      <p className="text-[9px] text-slate-450 dark:text-slate-500 mt-0.5">Scale: 0-100</p>
                    </div>

                    <div className="p-3.5 bg-gradient-to-br from-indigo-500/5 to-cyan-500/5 dark:from-indigo-500/10 dark:to-cyan-500/10 rounded-2xl border border-indigo-100 dark:border-indigo-900/20">
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider font-bold">Projected Grade</span>
                      <h4 className="text-2xl font-black text-cyan-600 dark:text-cyan-400 mt-1">{result.predicted_grade}</h4>
                      <p className="text-[9px] text-slate-455 dark:text-slate-500 mt-0.5">Grade boundaries</p>
                    </div>

                    <div className="p-3.5 bg-gradient-to-br from-cyan-500/5 to-emerald-500/5 dark:from-cyan-500/10 dark:to-emerald-500/10 rounded-2xl border border-cyan-100 dark:border-cyan-900/20">
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider font-bold">Pass Confidence</span>
                      <h4 className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">{result.pass_probability}%</h4>
                      <p className="text-[9px] text-slate-460 dark:text-slate-500 mt-0.5">ML probability</p>
                    </div>
                  </div>

                  {/* AI Advice Summary */}
                  <div className="space-y-2 text-xs">
                    <span className="font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center space-x-1">
                      <Sparkles className="h-3.5 w-3.5 text-violet-500 animate-pulse" />
                      <span>AI Academic Advisor Advice</span>
                    </span>
                    <p className="p-3 bg-violet-50/40 dark:bg-violet-950/15 border border-violet-100/50 dark:border-violet-900/15 rounded-xl text-slate-600 dark:text-slate-350 leading-relaxed italic">
                      "{result.ai_advice}"
                    </p>
                  </div>

                  {/* Dynamic Suggestions List */}
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Structured Recovery Suggestions
                    </span>
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {result.recommendations.map((rec, i) => {
                        const Icon = rec.type === "danger" ? XCircle : rec.type === "warning" ? AlertTriangle : CheckCircle;
                        return (
                          <div
                            key={i}
                            className={`flex items-start space-x-3 p-3 rounded-xl border text-xs leading-relaxed ${
                              rec.type === "danger"
                                ? "bg-rose-50/30 dark:bg-rose-950/10 border-rose-100 dark:border-rose-900/20 text-slate-700 dark:text-slate-300"
                                : rec.type === "warning"
                                ? "bg-amber-50/30 dark:bg-amber-950/10 border-amber-100 dark:border-amber-900/20 text-slate-700 dark:text-slate-300"
                                : rec.type === "info"
                                ? "bg-sky-50/30 dark:bg-sky-950/10 border-sky-100 dark:border-sky-900/20 text-slate-700 dark:text-slate-300"
                                : "bg-emerald-50/30 dark:bg-emerald-950/10 border-emerald-100 dark:border-emerald-900/20 text-slate-700 dark:text-slate-300"
                            }`}
                          >
                            <div className={`p-1 rounded-md shrink-0 ${getRecIconColor(rec.type)}`}>
                              <Icon className="h-4.5 w-4.5" />
                            </div>
                            <div>
                              <strong className="block text-slate-800 dark:text-slate-200 mb-0.5">
                                Improve {rec.feature}
                              </strong>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400">{rec.message}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>

                {/* PDF Print Actions */}
                <button
                  onClick={handleDownloadPDF}
                  className="w-full flex items-center justify-center space-x-2 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-sm font-bold shadow-md hover:opacity-90 transition-opacity duration-200"
                >
                  <Download className="h-4.5 w-4.5" />
                  <span>Download Academic Report PDF</span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card p-8 border-slate-200/50 dark:border-slate-800/30 h-full flex flex-col items-center justify-center text-center text-slate-400 dark:text-slate-500 min-h-[400px]"
              >
                <div className="p-4 rounded-full bg-slate-100 dark:bg-slate-800/50 mb-4 text-indigo-500 animate-pulse">
                  <BrainCircuit className="h-10 w-10" />
                </div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">Prediction Engine Ready</h4>
                <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xs mt-1.5 leading-relaxed">
                  Enter student name, adjust parameter levels on the left and trigger prediction to retrieve analytical scores and PDF reports.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
