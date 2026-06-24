import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import axios from 'axios';
import { AiOutlineExclamationCircle } from "react-icons/ai";
import { SiTicktick } from "react-icons/si";

const Signup = () => {
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3001/api/signup', formData);
      setSuccess('Signup successful! Please login.');
      setTimeout(() => {
        navigate('/login');
      }, 1500); // Optional delay to show success message before redirect
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
   
      <div className="login-container">
        <div className="login-left" />
        <div className="login-right">
          <div className="form-box">
            <img
              src="https://img.icons8.com/?size=100&id=25055&format=png&color=000000"
              alt="Logo"
              className="logo-img-login"
            />
            <h2>Sign Up</h2>

            {/* Success Message */}
            {success && <div className="form-message success"><SiTicktick/> {success}</div>}

            {/* Error Message */}
            {error && <div className="form-message error"><AiOutlineExclamationCircle/> {error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Your Name"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="input-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="input-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="submit-btn">Sign Up</button>
            </form>
            <p className="toggle-text">
              Already have an account? <Link to="/login"><span>Login</span></Link>
            </p>
          </div>
        </div>
      </div>
      
  );
};

export default Signup;
