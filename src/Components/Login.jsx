import React, { useState } from 'react';
import './Login.css'; 

// Terima props onNavigate
const Login = ({ onLogin, onNavigate }) => { 
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(''); 
    
    const loginSuccessful = onLogin(username, password);

    if (!loginSuccessful) {
      setError('Username atau password salah. Coba akun Admin (admin/123) atau Pelanggan (pelanggan/456).');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Login</h2>
        
        <form onSubmit={handleSubmit}>
          {/* ... (Input Username) ... */}
          <div className="input-group">
            <input 
              type="text" 
              placeholder="Username" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              className="login-input"
            />
          </div>

          {/* ... (Input Password) ... */}
          <div className="input-group">
            <input 
              type="password" 
              placeholder="Password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className="login-input"
            />
          </div>

          {error && <p className="error-text">{error}</p>}
          
          <button type="submit" className="login-button">
            Masuk
          </button>
        </form>

        {/* 🟢 OPSI DAFTAR BARU */}
        <p style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px' }}>
          Belum punya akun? 
          <a href="#" onClick={onNavigate} style={{ color: '#007bff', textDecoration: 'none', marginLeft: '5px' }}>
            Daftar Akun Baru
          </a>
        </p>

      </div>
    </div>
  );
};

export default Login;