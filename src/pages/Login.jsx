import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserShield, faFingerprint } from "@fortawesome/free-solid-svg-icons";
import { ArrowRight } from "lucide-react";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://159.203.5.70:8080/api/auth/login",
        { username, password },
        { 
          // Including this ensures cookies/sessions are handled correctly if the API requires them
          withCredentials: true 
        }
      );

      // Check for the specific success message your API returns
      if (response.data === "Login Successful. Session created." || response.status === 200) {
        
        // Since there is no token string, we set a placeholder to satisfy 
        // the isAuthenticated check in your App.jsx
        localStorage.setItem("token", "session_active");
        
        // Notify App.jsx to update its state immediately
        window.dispatchEvent(new Event("storage")); 
        
        console.log("Access Granted: Moving to Admin Dash");
        navigate("/admin-dash");

        // Fallback: Force jump if the router hangs
        setTimeout(() => {
          if (window.location.pathname !== "/admin-dash") {
            window.location.href = "/admin-dash";
          }
        }, 500);
      } else {
        setError("Login failed. Please check your credentials.");
      }
    } catch (err) {
      console.error("Login Error:", err);
      // Handle the case where the server returns an error object or string
      const errorMessage = typeof err.response?.data === 'string' 
        ? err.response.data 
        : (err.response?.data?.message || "Invalid credentials or server error");
      
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center text-slate-100 bg-slate-950">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950" />
      <div className="relative z-10 w-full max-w-sm bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-400/30 mb-4">
            <FontAwesomeIcon icon={faUserShield} className="text-indigo-400 text-xl" />
          </div>
          <h1 className="text-2xl font-semibold">Admin Login</h1>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 text-xs p-3 rounded-lg mb-4 text-center">
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleLogin}>
          <input
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Admin ID"
            className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-white text-black font-bold h-[50px] rounded-[15px] hover:bg-indigo-500 hover:text-white transition-all flex items-center justify-center gap-3"
          >
            {isLoading ? "Verifying..." : "Initialize Access"}
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}