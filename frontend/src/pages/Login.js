import React, { useState } from 'react';
import axios from 'axios';

export default function Login() {
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const apiBase = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const onLogin = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await axios.post(`${apiBase}/api/auth/login`, { identifier, password });
      localStorage.setItem('token', res.data.token);
      setMessage('Login successful');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Login failed');
    }
  };

  const onRegister = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!password || password.length < 6) return setMessage('Password must be at least 6 characters');
    try {
      const res = await axios.post(`${apiBase}/api/auth/register`, { name, email: identifier.includes('@') ? identifier : '', phone: phone || identifier, password });
      localStorage.setItem('token', res.data.token);
      setMessage('Registration successful');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div style={{ maxWidth: 420 }}>
      <div style={{ marginBottom: 12 }}>
        <button onClick={() => setMode('login')} disabled={mode === 'login'}>Login</button>
        <button onClick={() => setMode('register')} disabled={mode === 'register'} style={{ marginLeft: 8 }}>Register</button>
      </div>

      {mode === 'login' ? (
        <form onSubmit={onLogin}>
          <div>
            <label>Phone or Email</label>
            <input value={identifier} onChange={e => setIdentifier(e.target.value)} required />
          </div>
          <div>
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit">Login</button>
        </form>
      ) : (
        <form onSubmit={onRegister}>
          <div>
            <label>Name</label>
            <input value={name} onChange={e => setName(e.target.value)} required />
          </div>
          <div>
            <label>Email OR Phone</label>
            <input value={identifier} onChange={e => setIdentifier(e.target.value)} placeholder="email or phone" required />
          </div>
          <div>
            <label>Phone (optional if provided above)</label>
            <input value={phone} onChange={e => setPhone(e.target.value)} />
          </div>
          <div>
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit">Register</button>
        </form>
      )}

      <div style={{ marginTop: 12 }}>{message}</div>
    </div>
  );
}
