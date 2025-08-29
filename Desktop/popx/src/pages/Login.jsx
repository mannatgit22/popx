import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUser } from '../utils/userStorage';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Get registered user data
    const registeredUser = getUser();
    
    if (!registeredUser) {
      setError('No account found. Please register first.');
      return;
    }
    
    // Validate credentials
    if (formData.email !== registeredUser.email || formData.password !== registeredUser.password) {
      setError('Invalid email or password. Please try again.');
      return;
    }
    
    // Login successful
    navigate('/account');
  };

  return (
    <div className="login-container">
      <div className="login-content">
        <div className="login-header">
          <h1>Signin to your PopX account</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;