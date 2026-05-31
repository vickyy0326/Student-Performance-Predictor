import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
  Home, 
  BrainCircuit, 
  LayoutDashboard, 
  Info, 
  Mail, 
  LogOut, 
  LogIn, 
  UserPlus, 
  GraduationCap,
  GitCompare
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Sidebar({ user, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "Prediction Form", path: "/predict", icon: BrainCircuit },
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Student Comparison", path: "/compare", icon: GitCompare },
    { name: "About Project", path: "/about", icon: Info },
    { name: "Contact Page", path: "/contact", icon: Mail },
  ];

  const handleLogoutClick = () => {
    onLogout();
    navigate("/");
  };

  return (
    <aside className="w-64 fixed inset-y-0 left-0 z-20 flex flex-col glass border-r border-slate-200/50 dark:border-slate-800/30 m-4 rounded-2xl h-[calc(100vh-2rem)] transition-all duration-300">
      {/* Brand Header */}
      <div className="p-6 flex items-center space-x-3 border-b border-slate-200/40 dark:border-slate-800/20">
        <div className="bg-gradient-to-tr from-violet-600 to-indigo-600 p-2 rounded-xl text-white shadow-md shadow-indigo-100 dark:shadow-none">
          <GraduationCap className="h-6 w-6" />
        </div>
        <div>
          <h1 className="font-bold text-slate-800 dark:text-slate-100 text-sm leading-tight">
            EduPredict
          </h1>
          <span className="text-[10px] font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase">
            AI Analytics
          </span>
        </div>
      </div>

      {/* Main Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/20 dark:shadow-none scale-[1.02]"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/40 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
            >
              <Icon className={`h-4.5 w-4.5 ${isActive ? "text-white" : "text-slate-500 dark:text-slate-400"}`} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer Profile / Actions */}
      <div className="p-4 border-t border-slate-200/40 dark:border-slate-800/20">
        {user ? (
          <div className="space-y-3">
            <div className="flex items-center space-x-3 px-3 py-2 rounded-xl bg-slate-100/40 dark:bg-slate-800/30">
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-violet-500 to-cyan-500 flex items-center justify-center font-bold text-white text-xs">
                {user.username.substring(0, 2).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                  {user.username}
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 capitalize">
                  {user.role} Account
                </p>
              </div>
            </div>
            <button
              onClick={handleLogoutClick}
              className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl border border-rose-200/50 dark:border-rose-900/30 text-rose-600 dark:text-rose-400 text-xs font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all duration-200"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/login"
              className="flex items-center justify-center space-x-1.5 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 text-xs font-semibold hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-all duration-200"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Login</span>
            </Link>
            <Link
              to="/register"
              className="flex items-center justify-center space-x-1.5 px-3 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 transition-all duration-200"
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Sign Up</span>
            </Link>
          </div>
        )}
        <div className="mt-4 border-t border-slate-200/40 dark:border-slate-800/20 pt-4">
          <ThemeToggle />
        </div>
      </div>
    </aside>
  );
}
