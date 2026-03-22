import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

const PrivateRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, userRole } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (requiredRole && userRole !== requiredRole) return <Navigate to="/dashboard" replace />;
  
  return children;
};

const Navbar = () => {
  const { isAuthenticated, logout, userRole } = useAuth();
  
  return (
    <nav className="navbar">
      <div className="nav-brand">FitnessPro</div>
      <div className="nav-links">
        {isAuthenticated ? (
          <>
            <span className="nav-link">Role: {userRole}</span>
            <button className="btn btn-primary" onClick={logout} style={{ padding: '0.4rem 1rem' }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <a href="/login" className="nav-link">Login</a>
            <a href="/register" className="btn btn-primary" style={{ padding: '0.4rem 1rem' }}>Sign Up</a>
          </>
        )}
      </div>
    </nav>
  );
};

const AppRoutes = () => {
  const { isAuthenticated } = useAuth();
  
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route 
            path="/dashboard" 
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } 
          />
        </Routes>
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
