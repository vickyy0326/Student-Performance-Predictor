import React from "react";
import { motion } from "framer-motion";

export default function StatCard({ title, value, icon: Icon, description, trend, trendType = "success" }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="glass-card glow-card p-6 flex flex-col justify-between border-slate-200/50 dark:border-slate-800/30"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          {title}
        </span>
        <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      
      <div>
        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight mb-1">
          {value}
        </h3>
        <div className="flex items-center space-x-1.5">
          {trend && (
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
              trendType === "success" 
                ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400"
                : trendType === "danger"
                ? "bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
            }`}>
              {trend}
            </span>
          )}
          <span className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
            {description}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
