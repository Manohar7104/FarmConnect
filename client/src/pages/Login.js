import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data.token, res.data.user);
      const role = res.data.user.role;
      if (role === 'farmer') navigate('/farmer');
      else if (role === 'delivery') navigate('/delivery');
      else if (role === 'admin') navigate('/admin');
      else navigate('/marketplace');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const formStyle = {
    maxWidth: 400,
    margin: '40px auto',
    padding: 32,
    background: '#fff',
    borderRadius: 12,
    boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
    fontFamily: "'DM Sans', sans-serif",
  };
  const inputStyle = { width: '100%', padding: 12, marginBottom: 16, border: '1px solid #ddd', borderRadius: 8 };
  const btnStyle = {
    width: '100%',
    padding: 14,
    background: 'linear-gradient(135deg, #2d5016, #4a7c23)',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    fontSize: 16,
    fontWeight: 600,
    cursor: 'pointer',
  };

  return (
    <div style={formStyle}>
      <h2 style={{ marginBottom: 24, textAlign: 'center' }}>Login</h2>
      {error && <p style={{ color: '#c62828', marginBottom: 16 }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={inputStyle}
        />
        <button type="submit" disabled={loading} style={btnStyle}>{loading ? 'Logging in...' : 'Login'}</button>
      </form>
      <p style={{ marginTop: 16, textAlign: 'center' }}>Don't have an account? <Link to="/register">Register</Link></p>
    </div>
  );
}
