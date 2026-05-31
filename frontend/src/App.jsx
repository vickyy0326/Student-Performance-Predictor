import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PredictionForm from "./pages/PredictionForm";
import Dashboard from "./pages/Dashboard";
import Compare from "./pages/Compare";
import About from "./pages/About";
import Contact from "./pages/Contact";

export default function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <Router>
      <div className="min-h-screen bg-[var(--bg-color)] text-[var(--text-color)] flex transition-colors duration-300">
        
        {/* Responsive Sidebar navigation */}
        <Sidebar user={user} onLogout={handleLogout} />

        {/* Content Area to the right of fixed Sidebar */}
        <div className="flex-1 ml-64 min-h-screen flex flex-col p-4 md:p-6 overflow-hidden">
          
          {/* Header Actions */}
          <Navbar user={user} />

          {/* Page Routing */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={user ? <Navigate to="/predict" /> : <Login onLogin={handleLogin} />} />
              <Route path="/register" element={user ? <Navigate to="/predict" /> : <Register />} />
              <Route path="/predict" element={<PredictionForm user={user} />} />
              <Route path="/dashboard" element={<Dashboard user={user} />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              
              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          
        </div>
      </div>
    </Router>
  );
}
