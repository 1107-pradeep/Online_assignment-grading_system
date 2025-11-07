import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import "../App.css";
import loginBg from "../assets/login.jpg";

export default function Login() {
  const [id, setId] = useState("");
  const [pass, setPass] = useState("");
  const [role, setRole] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [registerType, setRegisterType] = useState(""); // "student" or "mentor"
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleInput = (e) => {
    const value = e.target.value;
    setId(value);
    if (/^\d{10}$/.test(value)) setRole("Student");
    else if (/[a-zA-Z]/.test(value) && /\d/.test(value)) setRole("Mentor");
    else setRole("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if ((id === "2400031017" || id === "1234567890") && pass === "1234567890")
      navigate("/student");
    else if (id === "harsha21" && pass === "1234567890")
      navigate("/mentor");
    else alert("Invalid ID or password");
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the registration data to your backend
    console.log("Registration Data:", {
      id,
      password: pass,
      email,
      role: registerType
    });
    
    alert(`Registration successful for ${registerType}! You can now login.`);
    // Switch back to login view
    setIsRegistering(false);
    setRegisterType("");
    setEmail("");
  };

  const renderRegisterForm = () => {
    if (!registerType) {
      return (
        <div className="register-options">
          <h3>Register As</h3>
          <button 
            type="button" 
            className="role-btn"
            onClick={() => setRegisterType("student")}
          >
            Student
          </button>
          <button 
            type="button" 
            className="role-btn"
            onClick={() => setRegisterType("mentor")}
          >
            Mentor
          </button>
          <button 
            type="button" 
            className="back-btn"
            onClick={() => setIsRegistering(false)}
          >
            Back to Login
          </button>
        </div>
      );
    }

    return (
      <form onSubmit={handleRegisterSubmit}>
        <h3>Register as {registerType.charAt(0).toUpperCase() + registerType.slice(1)}</h3>
        
        <input
          type="text"
          placeholder={registerType === "student" ? "Student ID (10 digits)" : "Mentor ID"}
          value={id}
          onChange={handleInput}
          required
        />
        
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        
        <input
          type="password"
          placeholder="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          required
        />
        
        <button type="submit">Register</button>
        
        <button 
          type="button" 
          className="back-btn"
          onClick={() => setRegisterType("")}
        >
          Back to Role Selection
        </button>
      </form>
    );
  };

  const renderLoginForm = () => {
    return (
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter ID"
          value={id}
          onChange={handleInput}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          required
        />
        <button type="submit">Login</button>
        <div className="role-info">{role && `Detected Role: ${role}`}</div>
        <a href="#" onClick={(e) => { e.preventDefault(); setIsRegistering(true); }}>
          Create New Account
        </a>
        <a href="#">Forgot Password?</a>
      </form>
    );
  };

  return (
    <div
      className="login-page"
      style={{
        background: `url(${loginBg}) no-repeat center center/cover`,
      }}
    >
      <div className="login-box">
        <h2>
          {isRegistering ? "Assignment Portal Register" : "Assignment Portal Login"}
        </h2>
        
        {isRegistering ? renderRegisterForm() : renderLoginForm()}
      </div>
    </div>
  );
}