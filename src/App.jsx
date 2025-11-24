import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './utils/useAuth';
import Login from './components/Login';
import Register from './components/Register';
import Home from './pages/Home';
import './App.css';

const AppContent = () => {
  const { isAuthenticated, logout } = useAuth();
  const [authMode, setAuthMode] = useState('login');

  if (!isAuthenticated) {
    return (
      <>
        {authMode === 'login' ? (
          <Login
            onLoginSuccess={() => {}}
            onSwitchToRegister={() => setAuthMode('register')}
          />
        ) : (
          <Register
            onRegisterSuccess={() => {}}
            onSwitchToLogin={() => setAuthMode('login')}
          />
        )}
      </>
    );
  }

  return <Home onLogout={logout} />;
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
