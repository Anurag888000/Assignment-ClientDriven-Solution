import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

const Register = ({ onToggle }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Registration successful! Please log in.");
      onToggle(); // Switch back to login form
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="form">
        <h2>Create an Account</h2>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address"
          required
          className="input-field"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password (min. 6 characters)"
          required
          className="input-field"
        />
        {/* Use a class for consistent error styling */}
        {error && <p className="error-message">{error}</p>}
        <button type="submit" className="submit-button">
          Register
        </button>
      </form>
      <p className="toggle-auth">
        Already have an account? <span onClick={onToggle}>Login here</span>
      </p>
    </>
  );
};

export default Register;
