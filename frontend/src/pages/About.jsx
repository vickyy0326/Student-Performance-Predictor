import React from "react";
import { motion } from "framer-motion";
import { Brain, Layers, GitMerge, LineChart, Code2, Cpu } from "lucide-react";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-12 text-left max-w-5xl mx-auto"
    >
      {/* Intro Header */}
      <motion.div variants={itemVariants}>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
          About The AI Predictor Project
        </h2>
        <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
          A deep dive into the engineering, pipelines, and machine learning models behind our student performance forecasts.
        </p>
      </motion.div>

      {/* Project Overview */}
      <motion.section variants={itemVariants} className="glass-card p-6 md:p-8 border-slate-200/50 dark:border-slate-800/30 space-y-4">
        <h3 className="text-lg font-bold text-slate-850 dark:text-slate-150">
          Core Objective & Architecture
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed">
          The main purpose of the <strong>Student Performance Predictor</strong> is to deploy an intelligence layer on top of academic tracking. Research shows that simple indicators—such as daily sleep schedules, social media habits, and attendance rates—share deep mathematical correlations with test margins. By feeding student attributes into regression and classification estimators, we calculate continuous marks projection and predict failure status dynamically.
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-455 leading-relaxed">
          The project utilizes a decoupled <strong>React.js frontend</strong> with styling compiled using <strong>Tailwind CSS</strong>, leveraging <strong>Framer Motion</strong> for interactive page states. The backend relies on a <strong>Flask API framework</strong> backed by a lightweight, durable <strong>SQLite database</strong>, exposing predictions, analytics, and custom dataset retraining in real-time.
        </p>
      </motion.section>

      {/* ML Pipeline Explanations */}
      <section className="space-y-6">
        <motion.h3 variants={itemVariants} className="text-lg font-bold text-slate-850 dark:text-slate-150">
          Supervised Machine Learning Pipeline
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Linear & Logistic Regression",
              desc: "Fits straight lines (Regression) or sigmoidal probability curves (Classification) using standard least-squares. Exposes clean baseline weights showing exact mathematical coefficients for study schedules.",
              icon: LineChart,
              math: "y = β₀ + β₁X₁ + ... + βₙXₙ"
            },
            {
              title: "Decision Trees",
              desc: "Builds hierarchy structures of conditional checks (e.g. if Attendance < 75%). Recursively splits parameters using Gini Impurity (classifiers) or Mean Squared Error (regressors) to reach pure leave nodes.",
              icon: GitMerge,
              math: "Gini = 1 - Σ (pᵢ)²"
            },
            {
              title: "Random Forest Ensembles",
              desc: "Trains collections of Decision Trees over randomized subset features (Bagging). Random Forests reduce high variance and prevent overfitting, yielding the most generalized final results.",
              icon: Layers,
              math: "RF = Mean of Tree Estimates"
            }
          ].map((algo, i) => {
            const Icon = algo.icon;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                className="glass-card p-6 border-slate-200/50 dark:border-slate-800/30 flex flex-col justify-between"
              >
                <div>
                  <div className="p-2.5 w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 mb-4 flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100 mb-2">
                    {algo.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                    {algo.desc}
                  </p>
                </div>
                <div className="p-2 bg-slate-50 dark:bg-slate-900/40 border border-slate-200/30 dark:border-slate-800/20 rounded-lg text-center font-mono text-[9px] text-indigo-600 dark:text-indigo-400 font-semibold">
                  {algo.math}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Code Quality & Modular Structures */}
      <motion.section variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-850 dark:text-slate-150">
            Explainable & High-Fidelity Data
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            A key highlight for college major presentations is our <strong>explainable AI setup</strong>. Every prediction comes with a dynamically constructed chart highlighting feature importance, which makes it incredibly simple to defend and explain in project interviews. Rather than relying on black-box predictions, examiners can review how each input slider changes the internal scaling vectors instantly.
          </p>
          <div className="flex items-center space-x-3 text-indigo-600 dark:text-indigo-400">
            <Cpu className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Scikit-Learn & Pandas Native API</span>
          </div>
        </div>

        <div className="glass-card p-6 border-slate-200/50 dark:border-slate-800/30 space-y-3">
          <h4 className="font-bold text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Future Scope Expansion
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-650 dark:text-slate-400">
            {[
              "Integration with central student database management (ERP systems).",
              "Deployment of Neural Networks (MLP Regressors) to handle massive state sizes.",
              "Development of multi-class subject-wise predictors (predicting Math vs. Physics).",
              "Push notifications advising student warning thresholds directly to parent devices."
            ].map((scope, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">•</span>
                <span>{scope}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.section>
    </motion.div>
  );
}
