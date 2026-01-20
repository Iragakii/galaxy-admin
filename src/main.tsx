import ReactDOM from 'react-dom/client'
import './style.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './Layout/LoginPage/LoginPage'
import AdminDashboard from './Layout/AdminDashboard/AdminDashboard'
import { useEffect, useState } from 'react'

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    // Check if user is logged in on initial render
    const user = localStorage.getItem('user');
    return !!user;
  });

  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route 
        path="/admin/dashboard" 
        element={
          isAuthenticated ? <AdminDashboard /> : <Navigate to="/" />
        } 
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

ReactDOM.createRoot(document.getElementById('app')!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)