import React, { useState } from 'react';
// Asumsi Anda sudah memiliki Login.css
import './Login.css'; 

// Terima onRegister (fungsi dari App.js) dan onNavigate (kembali ke Login)
const Register = ({ onRegister, onNavigate }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('');
    
    // Panggil fungsi handleRegister dari App.js
    const result = onRegister(username, password, name);

    if (result.success) {
      alert(result.message); // Tampilkan notifikasi sukses sebelum pindah
      // onNavigate() sudah dipanggil di App.js saat sukses, jadi tidak perlu di sini
    } else {
      setMessage(result.message);
    }
  };

  return (
    // Re-use styling container dari Login
    <div className="login-container"> 
      <div className="login-box"> 
        <h2 className="login-title">Daftar Akun Baru</h2>
        
        <form onSubmit={handleSubmit}>
          
          {/* INPUT NAMA LENGKAP */}
          <div className="input-group">
            <input 
              type="text" 
              placeholder="Nama Lengkap" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className="login-input"
              required
            />
          </div>

          {/* INPUT USERNAME */}
          <div className="input-group">
            <input 
              type="text" 
              placeholder="Username" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              className="login-input"
              required
            />
          </div>

          {/* INPUT PASSWORD */}
          <div className="input-group">
            <input 
              type="password" 
              placeholder="Password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className="login-input"
              required
            />
          </div>

          {message && <p className="error-text">{message}</p>}
          
          <button type="submit" className="login-button" style={{ backgroundColor: '#28a745' }}>
            Daftar Sekarang
          </button>
        </form>

        {/* 🟢 OPSI KEMBALI KE LOGIN */}
        <p style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px' }}>
          Sudah punya akun? 
          <a href="#" onClick={onNavigate} style={{ color: '#007bff', textDecoration: 'none', marginLeft: '5px' }}>
            Masuk di sini
          </a>
        </p>

      </div>
    </div>
  );
};

export default Register;