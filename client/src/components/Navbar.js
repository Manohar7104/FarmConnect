import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navStyle = {
    background: 'linear-gradient(135deg, #2d5016 0%, #4a7c23 100%)',
    color: '#fff',
    padding: '12px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    fontFamily: "'DM Sans', sans-serif",
  };
  const brandStyle = { fontSize: 22, fontWeight: 700, textDecoration: 'none', color: '#fff' };
  const linkStyle = { color: '#fff', textDecoration: 'none', marginLeft: 20, fontSize: 15 };
  const btnStyle = {
    background: 'rgba(255,255,255,0.2)',
    border: '1px solid rgba(255,255,255,0.5)',
    color: '#fff',
    padding: '8px 16px',
    borderRadius: 8,
    cursor: 'pointer',
    fontSize: 14,
  };

  return (
    <nav style={navStyle}>
      <Link to="/" style={brandStyle}>🌾 FarmConnect</Link>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Link to="/marketplace" style={linkStyle}>Marketplace</Link>
        <Link to="/farmers" style={linkStyle}>Farmers</Link>
        {user ? (
          <>
            {user.role === 'buyer' && (
              <Link to="/cart" style={{ ...linkStyle, position: 'relative' }}>
                🛒 Cart {cartCount > 0 && <span style={{ background: '#ff6b35', borderRadius: 10, padding: '2px 6px', fontSize: 11, marginLeft: 4 }}>{cartCount}</span>}
              </Link>
            )}
            {user.role === 'buyer' && <Link to="/orders" style={linkStyle}>Orders</Link>}
            {user.role === 'farmer' && <Link to="/farmer" style={linkStyle}>Dashboard</Link>}
            {user.role === 'delivery' && <Link to="/delivery" style={linkStyle}>Deliveries</Link>}
            {user.role === 'admin' && <Link to="/admin" style={linkStyle}>Admin</Link>}
            <span style={{ marginLeft: 12, fontSize: 14 }}>{user.name}</span>
            <button onClick={handleLogout} style={btnStyle}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={linkStyle}>Login</Link>
            <Link to="/register" style={{ ...linkStyle, ...btnStyle }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
