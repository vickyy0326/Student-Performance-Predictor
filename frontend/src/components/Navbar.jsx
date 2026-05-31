import React from "react";
import { useLocation } from "react-router-dom";
import { User, Bell, ChevronRight } from "lucide-react";

export default function Navbar({ user }) {
  const location = useLocation();

  // Simple breadcrumb label mapping
  const getPageTitle = () => {
    switch (location.pathname) {
      case "/":
        return "Home Hub";
      case "/predict":
        return "Prediction Module";
      case "/dashboard":
        return "Analytics Dashboard";
      case "/about":
        return "About Project";
      case "/contact":
        return "Contact Support";
      case "/login":
        return "Account Sign In";
      case "/register":
        return "Account Registration";
      default:
        return "EduPredict Portal";
    }
  };

  return (
    <header className="glass-card mb-6 px-6 py-4 flex items-center justify-between border-slate-200/50 dark:border-slate-800/30">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center space-x-2 text-xs font-semibold text-slate-400 dark:text-slate-500">
        <span>EduPredict AI</span>
        <ChevronRight className="h-3 w-3" />
        <span className="text-slate-800 dark:text-slate-200 font-bold">
          {getPageTitle()}
        </span>
      </div>

      {/* Control Actions */}
      <div className="flex items-center space-x-4">
        {/* Simple Notification Dot */}
        <button className="p-2 rounded-xl relative hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors duration-200">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-400 ring-2 ring-white dark:ring-darkBg"></span>
        </button>

        {/* User Account Info */}
        {user ? (
          <div className="flex items-center space-x-3 pl-2 border-l border-slate-200 dark:border-slate-800">
            <div className="hidden md:block text-right">
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                {user.username}
              </p>
              <p className="text-[10px] text-indigo-600 dark:text-indigo-400 uppercase tracking-wider font-semibold">
                {user.role}
              </p>
            </div>
            <div className="h-9 w-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-semibold">
              <User className="h-4.5 w-4.5" />
            </div>
          </div>
        ) : (
          <div className="flex items-center space-x-2 pl-2 border-l border-slate-200 dark:border-slate-800">
            <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
              Not Signed In
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
