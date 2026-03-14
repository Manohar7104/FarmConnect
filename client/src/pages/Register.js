import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'buyer', phone: '', pincode: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/register', {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
        phone: form.phone,
        location: { pincode: form.pincode },
      });
      login(res.data.token, res.data.user);
      const role = res.data.user.role;
      if (role === 'farmer') navigate('/farmer');
      else if (role === 'delivery') navigate('/delivery');
      else if (role === 'admin') navigate('/admin');
      else navigate('/marketplace');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const formStyle = {
    maxWidth: 420,
    margin: '40px auto',
    padding: 32,
    background: '#fff',
    borderRadius: 12,
    boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
    fontFamily: "'DM Sans', sans-serif",
  };
  const inputStyle = { width: '100%', padding: 12, marginBottom: 16, border: '1px solid #ddd', borderRadius: 8, boxSizing: 'border-box' };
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
      <h2 style={{ marginBottom: 24, textAlign: 'center' }}>Register</h2>
      {error && <p style={{ color: '#c62828', marginBottom: 16 }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          style={inputStyle}
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Password (min 6)"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
          minLength={6}
          style={inputStyle}
        />
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          style={inputStyle}
        >
          <option value="buyer">Buyer</option>
          <option value="farmer">Farmer</option>
          <option value="delivery">Delivery Partner</option>
        </select>
        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          style={inputStyle}
        />
        <input
          placeholder="Pincode"
          value={form.pincode}
          onChange={(e) => setForm({ ...form, pincode: e.target.value })}
          style={inputStyle}
        />
        <button type="submit" disabled={loading} style={btnStyle}>{loading ? 'Registering...' : 'Register'}</button>
      </form>
      <p style={{ marginTop: 16, textAlign: 'center' }}>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}
