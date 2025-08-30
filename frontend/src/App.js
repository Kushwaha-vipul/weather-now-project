import React, { useState } from 'react';
import WeatherForm from './components/WeatherForm';
import Navbar from './components/Navbar';

import Signup from './components/Signup';
import Login from './components/Login';
import ProtectedPage from './components/ProtectedPage';
import { isAuthenticated, logout } from './auth/authService';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [loggedIn, setLoggedIn] = useState(isAuthenticated());
  const [showSignup, setShowSignup] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const handleLogout = () => {
    logout();
    setLoggedIn(false);
    toast.info("Logged out successfully");
  };


  const onSignupSuccess = () => {
    setShowSignup(false);
    toast.success("Registration successful, please login");
  };

  const onLoginSuccess = () => {
    setShowLogin(false);
    setLoggedIn(true);
    toast.success("Login successful");
  };

  return (
    <>
      <Navbar
        loggedIn={loggedIn}
        onLogout={handleLogout}
        onShowSignup={() => {
          setShowSignup(true);
          setShowLogin(false);
        }}
        onShowLogin={() => {
          setShowLogin(true);
          setShowSignup(false);
        }}
      />

      {!loggedIn && (showSignup || showLogin) && (
        <div className="modal">
          {showSignup && <Signup onSuccess={onSignupSuccess} />}
          {showLogin && <Login onLoginSuccess={onLoginSuccess} />}
          <button onClick={() => { setShowSignup(false); setShowLogin(false); }}>Close</button>
        </div>
      )}

      {loggedIn ? (
        <>
          <ProtectedPage />
          <WeatherForm loggedIn={loggedIn} /> 
        </>
      ) : (
        <>
          
          <ProtectedPage />
          <WeatherForm loggedIn={loggedIn} /> 
        </>
      )}

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
