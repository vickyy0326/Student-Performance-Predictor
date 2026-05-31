import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BrainCircuit, LayoutDashboard, Trophy, Download, Moon, ShieldCheck, ArrowRight, Zap, Database } from "lucide-react";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-12"
    >
      {/* Hero Section */}
      <motion.section 
        variants={itemVariants} 
        className="glass-card p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between border-slate-200/50 dark:border-slate-800/30"
      >
        {/* Glow Spheres in background */}
        <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-violet-500/10 dark:bg-violet-400/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 bg-cyan-500/10 dark:bg-cyan-400/10 rounded-full blur-3xl -z-10"></div>

        <div className="md:w-3/5 space-y-6 text-left">
          <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider">
            Machine Learning Powered Education
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 dark:text-slate-100 leading-tight">
            Predict Academic Outcomes with <span className="text-gradient">Intelligent AI Analytics</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base max-w-xl leading-relaxed">
            Understand how student habits, attendance patterns, and study techniques mathematically relate to final marks. Deploy Random Forests and Regression pipelines to generate instant grade reportings and personalized suggestions.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link to="/predict" className="btn-gradient px-6 py-3 rounded-xl text-sm flex items-center space-x-2">
              <span>Try Predictor Now</span>
              <ArrowRight className="h-4.5 w-4.5" />
            </Link>
            <Link to="/dashboard" className="px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/30 text-slate-700 dark:text-slate-350 text-sm font-semibold hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-all duration-200">
              View Analytics
            </Link>
          </div>
        </div>

        {/* Floating Interactive Artwork */}
        <div className="md:w-1/3 mt-8 md:mt-0 relative flex justify-center">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="w-48 h-48 md:w-56 md:h-56 bg-gradient-to-tr from-violet-600 to-indigo-600 rounded-3xl flex items-center justify-center shadow-2xl relative"
          >
            <BrainCircuit className="h-24 w-24 text-white" />
            
            {/* Visual orbiting decorations */}
            <span className="absolute -top-3 -right-3 h-8 w-8 rounded-full bg-cyan-400/90 shadow-md flex items-center justify-center text-white text-[10px] font-bold">A+</span>
            <span className="absolute -bottom-4 -left-2 h-10 w-10 rounded-full bg-slate-950/80 shadow-md flex items-center justify-center text-indigo-400 text-xs font-bold border border-slate-800">92%</span>
          </motion.div>
        </div>
      </motion.section>

      {/* Unique Original Features Grid */}
      <section className="space-y-6">
        <motion.div variants={itemVariants} className="text-center max-w-xl mx-auto space-y-2">
          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
            Original Project Capabilities
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
            Engineered with special features that lift this machine learning application to a premium graduation standard.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Multi-Model Selection",
              desc: "Compares Random Forest, Decision Tree, and Linear/Logistic models to deploy the absolute best performer.",
              icon: Zap,
              color: "from-amber-500 to-orange-500",
            },
            {
              title: "Dynamic Recommendations",
              desc: "Provides instant feedback suggesting increases in study habits or warnings on low class attendance levels.",
              icon: BrainCircuit,
              color: "from-violet-500 to-purple-500",
            },
            {
              title: "Dynamic PDF Exporting",
              desc: "Extracts your prediction card, custom recommendations, and grades directly into an official printable layout.",
              icon: Download,
              color: "from-cyan-500 to-blue-500",
            },
            {
              title: "CSV Retraining Engine",
              desc: "Admins can upload an updated CSV file to automatically trigger backend ML training on a new student base.",
              icon: Database,
              color: "from-emerald-500 to-teal-500",
            },
          ].map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="glass-card p-6 flex flex-col justify-between border-slate-200/50 dark:border-slate-800/30 relative"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${feature.color} flex items-center justify-center text-white mb-4 shadow-sm`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* How It Works section */}
      <motion.section 
        variants={itemVariants}
        className="glass-card p-8 border-slate-200/50 dark:border-slate-800/30"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="md:w-1/2 space-y-4 text-left">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
              The Academic Prediction Pipeline
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Our backend pipeline cleans features (handling scaling, test splits, and cross-evaluation) and compiles performance. By feeding indicators like sleep hours, extracurricular involvement, and study patterns into statistical regressions, we secure highly robust insights.
            </p>
            <div className="space-y-2">
              {[
                { title: "Linear / Logistic Regressions", desc: "For clean baseline weights & overall probabilities." },
                { title: "Decision Tree Models", desc: "For logical structural branchings and parameter splits." },
                { title: "Random Forest Estimators", desc: "For robust feature ensemble bagging." },
              ].map((algo, idx) => (
                <div key={idx} className="flex items-start space-x-3 text-left">
                  <span className="mt-0.5 h-4 w-4 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center rounded-full text-[10px] font-bold">
                    {idx + 1}
                  </span>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800 dark:text-slate-200">{algo.title}</h5>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500">{algo.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="md:w-2/5 grid grid-cols-2 gap-4">
            <div className="glass-card p-4 border-slate-200/50 dark:border-slate-800/30 flex flex-col items-center justify-center text-center">
              <Trophy className="h-8 w-8 text-amber-500 mb-2 animate-bounce" />
              <h5 className="font-bold text-sm text-slate-800 dark:text-slate-200">Ranking</h5>
              <p className="text-[10px] text-slate-400 dark:text-slate-500">Student Leaderboards</p>
            </div>
            <div className="glass-card p-4 border-slate-200/50 dark:border-slate-800/30 flex flex-col items-center justify-center text-center">
              <Moon className="h-8 w-8 text-indigo-400 mb-2" />
              <h5 className="font-bold text-sm text-slate-800 dark:text-slate-200">Sleep/Habits</h5>
              <p className="text-[10px] text-slate-400 dark:text-slate-500">Schedule Impact Correlation</p>
            </div>
            <div className="glass-card p-4 border-slate-200/50 dark:border-slate-800/30 flex flex-col items-center justify-center text-center col-span-2">
              <LayoutDashboard className="h-8 w-8 text-violet-500 mb-2" />
              <h5 className="font-bold text-sm text-slate-800 dark:text-slate-200">Interactive Recharts</h5>
              <p className="text-[10px] text-slate-400 dark:text-slate-500">Dynamic Attendance vs Score Analytics</p>
            </div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}
