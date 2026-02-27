import React, { useState } from 'react';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');

  return (
    <div className="futuristic-container">
      {/* Background blobs for the smooth, glowing effect */}
      <div className="blob blob-purple"></div>
      <div className="blob blob-blue"></div>

      <div className="glass-login-card">
        <div className="login-header">
          <div className="neon-circle">V</div>
          <h1>SYSTEM LOGIN</h1>
          <p className="subtitle">Authentication Required // Level 01</p>
        </div>

        <form className="cyber-form">
          <div className="input-field">
            <input 
              type="email" 
              required 
              placeholder=" " 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label>IDENTIFIER</label>
            <div className="indicator"></div>
          </div>

          <div className="input-field">
            <input type="password" required placeholder=" " />
            <label>ACCESS_CODE</label>
            <div className="indicator"></div>
          </div>

          <button type="submit" className="action-btn">
            INITIALIZE
          </button>
        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        {/* Scaled Google Button to fix the 'giant logo' issue */}
        <button className="google-link-btn">
          <img 
            src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" 
            alt="G" 
          />
          SECURE LINK WITH GOOGLE
        </button>

        <div className="scanline"></div>
      </div>
    </div>
  );
};

export default Login;