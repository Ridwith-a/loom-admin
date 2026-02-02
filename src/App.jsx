import { Route, Routes, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './App.css';
import Login from './pages/Login';
import Admindash from './pages/Admindash'; 

function App() {
  // 1. App tracks the login state
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    const checkAuth = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };
    // 2. App listens for the "storage" event from Login.jsx
    window.addEventListener("storage", checkAuth);
    return () => window.removeEventListener("storage", checkAuth);
  }, []);

  return (
    <Routes>
      <Route path="/" element={!isLoggedIn ? <Login /> : <Navigate to="/admin-dash" replace />} />
      
      <Route 
        path="/admin-dash" 
        element={isLoggedIn ? <Admindash /> : <Navigate to="/" replace />} 
      />
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;