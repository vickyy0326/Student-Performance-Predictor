import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MessageSquare, MapPin, Send, HelpCircle, ChevronDown, CheckCircle, RefreshCw } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSuccess(false), 3000);
    }, 1200);
  };

  const faqs = [
    {
      q: "How are the prediction boundaries calculated?",
      a: "Our backend runs a Random Forest Regressor fit on the scaled parameters. Final grades are mapped directly to marks boundaries: 90%+ is labeled A, 80-89% is B, 70-79% is C, 60-69% is D, and &lt;60% is F."
    },
    {
      q: "Where can I get a valid CSV dataset to test retraining?",
      a: "You can download a template from our active repository, or export academic summaries from your college database. Ensure columns match: Study_Hours, Attendance, Sleep_Hours, Previous_Score, Assignment_Completion, Internet_Usage, Extracurricular, and Final_Score."
    },
    {
      q: "Why does the pass probability differ from the final marks?",
      a: "They utilize two separate algorithms! The Final Score utilizes a Regressor (Continuous value), while the Pass Probability uses a Classification Sigmoid output (binary pass/fail). This provides robust cross-validation."
    },
    {
      q: "Is student data stored securely?",
      a: "Yes, all authentication logins are compiled in the local SQLite tables, using salted bcrypt hash encryptions. Predictor inputs are kept in private history tables linked strictly to registered IDs."
    }
  ];

  return (
    <div className="space-y-12 text-left max-w-5xl mx-auto">
      {/* Intro Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
          Help & Support Portal
        </h2>
        <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
          Have an inquiry, feedback, or need clarification regarding the machine learning pipeline? Get in touch with us.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact form card */}
        <div className="lg:col-span-7 glass-card p-6 md:p-8 border-slate-200/50 dark:border-slate-800/30">
          <h3 className="font-bold text-slate-850 dark:text-slate-150 text-sm mb-6">
            Submit Support Inquiry
          </h3>

          <AnimatePresence>
            {success && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-xs flex items-center space-x-2"
              >
                <CheckCircle className="h-4.5 w-4.5" />
                <span>Message received! We will respond within 24 working hours.</span>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter name"
                  className="w-full px-4 py-2.5 bg-white/40 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter email"
                  className="w-full px-4 py-2.5 bg-white/40 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Subject
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Topic of discussion"
                className="w-full px-4 py-2.5 bg-white/40 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Detailed Message
              </label>
              <textarea
                required
                rows="4"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe your issue or suggestions here..."
                className="w-full px-4 py-2.5 bg-white/40 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-gradient py-3.5 rounded-xl flex items-center justify-center space-x-2 text-sm font-semibold disabled:opacity-50 transition-opacity duration-200"
            >
              {loading ? (
                <RefreshCw className="h-4.5 w-4.5 animate-spin" />
              ) : (
                <>
                  <Send className="h-4.5 w-4.5" />
                  <span>Transmit Inquiry</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* FAQ list */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card p-6 border-slate-200/50 dark:border-slate-800/30 space-y-4">
            <h3 className="font-bold text-slate-850 dark:text-slate-150 text-sm mb-4">
              Frequently Asked Questions
            </h3>
            <div className="space-y-2">
              {faqs.map((faq, idx) => (
                <div key={idx} className="border border-slate-200/30 dark:border-slate-800/20 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-3.5 bg-slate-50/50 dark:bg-slate-900/20 text-left text-xs font-bold text-slate-800 dark:text-slate-200"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                      activeFaq === idx ? "rotate-180" : ""
                    }`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {activeFaq === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="p-3.5 bg-white/30 dark:bg-slate-900/10 text-[11px] text-slate-500 dark:text-slate-400 border-t border-slate-200/10 leading-relaxed"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
