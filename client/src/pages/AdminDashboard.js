import React, { useEffect, useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import api from '../services/api';

function AdminUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get('/admin/users').then((r) => setUsers(r.data.users || [])).catch(() => setUsers([]));
  }, []);

  return (
    <div>
      <h2>Users</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f5f5f5' }}>
              <th style={{ padding: 12, textAlign: 'left' }}>Name</th>
              <th style={{ padding: 12 }}>Email</th>
              <th style={{ padding: 12 }}>Role</th>
              <th style={{ padding: 12 }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: 12 }}>{u.name}</td>
                <td style={{ padding: 12 }}>{u.email}</td>
                <td style={{ padding: 12 }}>{u.role}</td>
                <td style={{ padding: 12 }}>{u.isActive ? 'Active' : 'Inactive'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get('/admin/products').then((r) => setProducts(r.data.products || [])).catch(() => setProducts([]));
  }, []);

  const deleteProduct = (id) => {
    if (!window.confirm('Delete this product?')) return;
    api.delete(`/admin/products/${id}`).then(() => setProducts((p) => p.filter((x) => x._id !== id))).catch((e) => alert(e.response?.data?.message));
  };

  return (
    <div>
      <h2>Products</h2>
      <div style={{ display: 'grid', gap: 12 }}>
        {products.map((p) => (
          <div key={p._id} style={{ background: '#fff', padding: 16, borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>{p.name} - ₹{p.price} | Farmer: {p.farmerId?.name}</div>
            <button onClick={() => deleteProduct(p._id)} style={{ padding: '6px 12px', background: '#c62828', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/admin/orders').then((r) => setOrders(r.data.orders || [])).catch(() => setOrders([]));
  }, []);

  return (
    <div>
      <h2>Orders</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f5f5f5' }}>
              <th style={{ padding: 12 }}>ID</th>
              <th style={{ padding: 12 }}>Buyer</th>
              <th style={{ padding: 12 }}>Farmer</th>
              <th style={{ padding: 12 }}>Total</th>
              <th style={{ padding: 12 }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: 12 }}>#{o._id?.slice(-6)}</td>
                <td style={{ padding: 12 }}>{o.buyerId?.name}</td>
                <td style={{ padding: 12 }}>{o.farmerId?.name}</td>
                <td style={{ padding: 12 }}>₹{o.totalPrice}</td>
                <td style={{ padding: 12 }}>{o.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminAnalytics() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    api.get('/admin/analytics').then((r) => setAnalytics(r.data.analytics)).catch(() => setAnalytics(null));
  }, []);

  if (!analytics) return <p>Loading...</p>;

  const cardStyle = { background: '#fff', padding: 20, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', minWidth: 150 };

  return (
    <div>
      <h2>Analytics</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
        <div style={cardStyle}><div style={{ color: '#888', fontSize: 14 }}>Total Users</div><div style={{ fontSize: 28, fontWeight: 700 }}>{analytics.totalUsers}</div></div>
        <div style={cardStyle}><div style={{ color: '#888', fontSize: 14 }}>Farmers</div><div style={{ fontSize: 28, fontWeight: 700 }}>{analytics.totalFarmers}</div></div>
        <div style={cardStyle}><div style={{ color: '#888', fontSize: 14 }}>Products</div><div style={{ fontSize: 28, fontWeight: 700 }}>{analytics.totalProducts}</div></div>
        <div style={cardStyle}><div style={{ color: '#888', fontSize: 14 }}>Orders</div><div style={{ fontSize: 28, fontWeight: 700 }}>{analytics.totalOrders}</div></div>
        <div style={cardStyle}><div style={{ color: '#888', fontSize: 14 }}>Revenue</div><div style={{ fontSize: 28, fontWeight: 700 }}>₹{analytics.totalRevenue}</div></div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const linkStyle = { marginRight: 16, color: '#2d5016', textDecoration: 'none' };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: 24 }}>
      <h1>Admin Dashboard</h1>
      <nav style={{ marginBottom: 24 }}>
        <Link to="/admin" style={linkStyle}>Users</Link>
        <Link to="/admin/products" style={linkStyle}>Products</Link>
        <Link to="/admin/orders" style={linkStyle}>Orders</Link>
        <Link to="/admin/analytics" style={linkStyle}>Analytics</Link>
      </nav>
      <Routes>
        <Route path="/" element={<AdminUsers />} />
        <Route path="/products" element={<AdminProducts />} />
        <Route path="/orders" element={<AdminOrders />} />
        <Route path="/analytics" element={<AdminAnalytics />} />
      </Routes>
    </div>
  );
}
