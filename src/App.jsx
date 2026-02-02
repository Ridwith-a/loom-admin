import { Route, Routes, Navigate } from 'react-router-dom';
import './App.css';
import Login from './pages/Login';
import Admindash from './pages/Admindash'; 
import WorkerChat from './worker/WorkerChat';

function App() {
  // Helper to check if user is logged in
  const isAuthenticated = () => !!localStorage.getItem("userSession");

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      
      {/* Protected Routes */}
      <Route 
        path="/admin-dash" 
        element={isAuthenticated() ? <Admindash /> : <Navigate to="/" />} 
      />
      <Route 
        path="/worker-chat" 
        element={isAuthenticated() ? <WorkerChat /> : <Navigate to="/" />} 
      />
      
      {/* Catch-all redirect */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;