import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const heroStyle = {
  background: 'linear-gradient(135deg, #1a3a0a 0%, #2d5016 50%, #4a7c23 100%)',
  color: '#fff',
  padding: '80px 24px',
  textAlign: 'center',
  borderRadius: 16,
  margin: '0 24px 40px',
  fontFamily: "'DM Sans', sans-serif",
};
const cardStyle = {
  background: '#fff',
  borderRadius: 12,
  padding: 24,
  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  marginBottom: 20,
  textDecoration: 'none',
  color: '#333',
  display: 'block',
};

export default function Home() {
  const { user } = useAuth();
  const [recommendations, setRecommendations] = useState({ seasonal: [], trending: [] });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    api.get('/recommendations?type=seasonal', { headers }).then((r) => setRecommendations((s) => ({ ...s, seasonal: r.data.products || [] }))).catch(() => {});
    api.get('/recommendations?type=trending', { headers }).then((r) => setRecommendations((s) => ({ ...s, trending: r.data.products || [] }))).catch(() => {});
  }, []);

  const products = [...(recommendations.seasonal || []), ...(recommendations.trending || [])].slice(0, 8);

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
      <div style={heroStyle}>
        <h1 style={{ fontSize: 42, marginBottom: 12 }}>🌾 FarmConnect</h1>
        <p style={{ fontSize: 18, opacity: 0.95 }}>Direct from farm to your table. Fair prices. Fresh produce.</p>
        <div style={{ marginTop: 24, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/marketplace" style={{ background: '#fff', color: '#2d5016', padding: '12px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 600 }}>Browse Products</Link>
          <Link to="/farmers" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', padding: '12px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 600, border: '1px solid rgba(255,255,255,0.5)' }}>Find Farmers</Link>
        </div>
      </div>
      <h2 style={{ marginBottom: 16 }}>Featured Products</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
        {products.map((p) => (
          <Link key={p._id} to={`/product/${p._id}`} style={cardStyle}>
            <div style={{ height: 140, background: '#e8f5e9', borderRadius: 8, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48 }}>🥬</div>
            <div style={{ fontWeight: 600 }}>{p.name}</div>
            <div style={{ color: '#2d5016', fontWeight: 700 }}>₹{p.price}/{p.unit || 'kg'}</div>
            <div style={{ fontSize: 12, color: '#666' }}>by {p.farmerId?.name || 'Farmer'}</div>
          </Link>
        ))}
      </div>
      {products.length === 0 && (
        <p style={{ textAlign: 'center', color: '#888' }}>No products yet. Register as a farmer to add products!</p>
      )}
    </div>
  );
}
