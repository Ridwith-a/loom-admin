import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserShield,
  faLock,
  faFingerprint,
} from "@fortawesome/free-solid-svg-icons";
import { ArrowRight } from "lucide-react";


export default function AdminLogin() {
  // 1. State for form inputs
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); // Stop page reload
    setIsLoading(true);
    setError("");

    try {
      const response = await axios.post("http://159.203.5.70:8080/api/auth/login", {
        username: username,
        password: password,
      },{timeout: 5000});
      
      const successMsg = "Login Successful. Session created.";
    
    if (response.data === successMsg || response.data.message === successMsg) {
      console.log("Access Granted: Initializing Session...");
      
      // If your API returns a token/cookie in headers, Axios handles it.
      // If it returns a token in the body, save it:
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
      }

      navigate("/admin-dash");
    } else {
      // Handle cases where 200 OK is returned but message is different
      setError("Unexpected server response. Please try again.");
    }

  } catch (err) {
    console.error("Login Error:", err);
    
    // Check if it's a 401 Unauthorized or a network issue
    if (err.code === 'ECONNABORTED') {
      setError("Server took too long to respond. Check your connection.");
    } else if (err.response) {
      // The server responded with a status code outside the 2xx range
      setError(err.response.data || "Invalid Credentials.");
    } else {
      setError("Network Error: Cannot reach the Admin server.");
    }
  } finally {
    setIsLoading(false);
  }
};

     
  
  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center text-slate-100 font-sans">

      {/* ===== AI BACKGROUND ===== */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950" />

      {/* Animated gradient swirl */}
      <div className="absolute inset-0 opacity-50 blur-3xl animate-spin-slow
        bg-[conic-gradient(from_180deg_at_50%_50%,rgba(99,102,241,0.35),rgba(168,85,247,0.35),rgba(236,72,153,0.35),rgba(99,102,241,0.35))]" />

      {/* Floating orbs */}
      <div className="absolute -top-1/3 left-1/4 w-[28rem] h-[28rem] bg-indigo-500/20 rounded-full blur-[120px] animate-float" />
      <div className="absolute -bottom-1/3 right-1/4 w-[30rem] h-[30rem] bg-fuchsia-500/20 rounded-full blur-[140px] animate-float-slow" />

      {/* Floating AI Icons */}
      <FontAwesomeIcon
        icon={faFingerprint}
        className="absolute top-24 left-20 text-indigo-400/20 text-6xl animate-pulse"
      />
      <FontAwesomeIcon
        icon={faUserShield}
        className="absolute bottom-24 right-24 text-fuchsia-400/20 text-7xl animate-pulse"
      />

      {/* ===== LOGIN CARD ===== */}
      <div className="relative z-10 w-full max-w-sm bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl px-8 py-9">

        {/* HEADER */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-400/30 mb-5">
            <FontAwesomeIcon icon={faUserShield} className="text-indigo-400 text-xl" />
          </div>
          <h1 className="text-2xl font-semibold mb-1">Admin Login</h1>
          <p className="text-slate-400 text-xs">
            Secure access to <span className="font-bold text-neutral-300">Loom-Link</span> Admin Desk
          </p>
        </div>

        {/* FORM */}
        {error && (
  <div className="bg-red-500/10 border border-red-500/50 text-red-400 text-[10px] p-2 rounded mb-4 text-center">
    {error}
  </div>
)}
        <form className="space-y-5" onSubmit={handleLogin}>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Admin ID</label>
            <input
              type="text"
              required value={username}
              onChange={(e)=>setUsername(e.target.value)}
              placeholder="admin@loomlink"
              className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Password</label>
            <div className="relative">
              <input
                type="password"
                required value={password}
                onChange={(e)=>setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              {/* <FontAwesomeIcon
                icon={faLock}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm"
              /> */}
            </div>
          </div>

          {/* <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-sm font-semibold shadow-lg hover:scale-[1.03] transition"
          >
            Enter Admin Desk
          </button> */}

           {/* ACTION BUTTON - Fixed Visibility & Glow */}
              
                  <button type="submit" disabled={isLoading} className="relative w-full group mt-4 h-[50px] rounded-[20px] overflow-hidden disabled:opacity-50">
                    {/* Default State (White) */}
                    <div className="absolute inset-0 bg-white transition-transform duration-500 group-hover:translate-y-full" />
                    
                    {/* Hover State (AI Gradient) */}
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-500" />
                    
                    {/* External Glow on Hover */}
                    <div className="absolute -inset-8 bg-purple-500/40 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    
                    <div className="relative h-full w-full flex items-center justify-center gap-3">
                      <span className="text-black font-black text-sm tracking-widest uppercase transition-colors duration-500 group-hover:text-white">
                        {isLoading ? "Verifying..." : "Initialize Access"}
                      </span>
                    {!isLoading && <ArrowRight className="w-5 h-5 text-black transition-all duration-500 group-hover:text-white group-hover:translate-x-2" />}
                    </div>
                  </button>
              
        </form>

        {/* FOOTER */}
        <p className="mt-6 text-center text-[11px] text-slate-300">
          Authorized personnel only • Activity monitored
        </p>
      </div>
    </div>
  );
}
