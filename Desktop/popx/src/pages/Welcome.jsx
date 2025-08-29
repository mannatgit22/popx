import React from 'react';
import { useNavigate } from 'react-router-dom';
import { isUserLoggedIn } from '../utils/userStorage';
import './Welcome.css';

const Welcome = () => {
  const navigate = useNavigate();

  // Redirect to account if user is already logged in
  React.useEffect(() => {
    if (isUserLoggedIn()) {
      navigate('/account');
    }
  }, [navigate]);

  return (
    <div className="welcome-container">
      <div className="welcome-content">
        <div className="welcome-text">
          <h1>Welcome to PopX</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
        </div>
        
        <div className="welcome-buttons">
          <button 
            className="btn-primary"
            onClick={() => navigate('/register')}
          >
            Create Account
          </button>
          <button 
            className="btn-secondary"
            onClick={() => navigate('/login')}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;