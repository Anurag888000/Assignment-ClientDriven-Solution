import React, { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import "./App.css"; 
function AppContent() {
  const { currentUser, loading } = useAuth();
  const [isRegistering, setIsRegistering] = useState(false);

  const toggleForm = () => {
    setIsRegistering(!isRegistering);
  };

  if (loading) {
    return <h1>Loading...</h1>; // Or a spinner component
  }

  return (
    <div>
      {currentUser ? (
        <Dashboard />
      ) : (
        <div className="auth-container">
          {isRegistering ? (
            <Register onToggle={toggleForm} />
          ) : (
            <Login onToggle={toggleForm} />
          )}
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <AppContent />
      </div>
    </AuthProvider>
  );
}

export default App;
