import React from 'react';
import './login.css';

const Login = () => {
  return (
    <div className="login-page-wrapper">
      <div className="glass-login-card">
        <div className="neon-circle">W</div>
        
        <header className="login-header">
          <h1>SYSTEM LOGIN</h1>
          <p className="subtitle">Authentication Required // Level 01</p>
        </header>

        <form className="login-form">
          <div className="input-field">
            <input type="email" required placeholder=" " />
            <label>Email</label>
            <div className="indicator"></div>
          </div>

          <div className="input-field">
            <input type="password" required placeholder=" " />
            <label>Password</label>
            <div className="indicator"></div>
          </div>

          <button type="submit" className="action-btn">Login</button>
        </form>

        <div className="divider">OR</div>

        <button className="google-link-btn">
          <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google Logo" />
          <span>SECURE LINK WITH GOOGLE</span>
        </button>
      </div>
    </div>
  );
};

export default Login;