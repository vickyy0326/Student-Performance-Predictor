import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark" || 
      (!localStorage.getItem("theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className={`flex items-center justify-center space-x-2.5 w-full px-5 py-3 rounded-2xl border-2 shadow-sm transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.99] font-bold text-xs uppercase tracking-wider cursor-pointer ${
        darkMode
          ? "bg-[#243042] border-[#ffffff] text-[#f8fafc] hover:bg-[#2c3b52]"
          : "bg-[#f8fafc] border-[#1e293b] text-[#1e293b] hover:bg-[#f1f5f9]"
      }`}
      title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      {darkMode ? (
        <>
          <Sun className="h-4.5 w-4.5 text-amber-400 animate-pulse fill-amber-450" />
          <span>Light Mode</span>
        </>
      ) : (
        <>
          <Moon className="h-4.5 w-4.5 text-indigo-600 animate-bounce fill-indigo-100" />
          <span>Dark Mode</span>
        </>
      )}
    </button>
  );
}
