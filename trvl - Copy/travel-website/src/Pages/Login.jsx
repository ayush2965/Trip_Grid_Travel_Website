import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import axios from 'axios';
import { SiTicktick } from "react-icons/si";
import { AiOutlineExclamationCircle } from "react-icons/ai";

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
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
      const res = await axios.post('http://localhost:3001/api/login', formData);

      // Store token and user in localStorage
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      setSuccess(`Welcome back, ${res.data.user.fullName}`);

      //delay before navigating to allow user to see the success message
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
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
            <h2>Login</h2>

            {/* Success Message */}
            {success && (
              <div className="form-message success">
                <SiTicktick /> {success}
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="form-message error">
                <AiOutlineExclamationCircle /> {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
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
              <button type="submit" className="submit-btn">Login</button>
            </form>

            <p className="toggle-text">
              Don't have an account? <Link to="/signup"><span>Sign up</span></Link>
            </p>
          </div>
        </div>
      </div>
      
  );
};

export default Login;
