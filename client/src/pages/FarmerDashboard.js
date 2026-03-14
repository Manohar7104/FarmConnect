import React, { useEffect, useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import api from '../services/api';

function CreateFarmerProfile({ onDone }) {
  const [form, setForm] = useState({ farmName: '', description: '', crops: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/farmer/profile', {
        farmName: form.farmName,
        description: form.description,
        crops: form.crops.split(',').map((s) => s.trim()).filter(Boolean),
      });
      onDone();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed');
    }
  };

  const inputStyle = { width: '100%', padding: 10, marginBottom: 12, border: '1px solid #ddd', borderRadius: 8 };
  return (
    <div style={{ background: '#fff', padding: 24, borderRadius: 12, maxWidth: 400, marginBottom: 24 }}>
      <h3>Create Farmer Profile</h3>
      <form onSubmit={handleSubmit}>
        <input placeholder="Farm name" value={form.farmName} onChange={(e) => setForm({ ...form, farmName: e.target.value })} required style={inputStyle} />
        <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} style={inputStyle} rows={3} />
        <input placeholder="Crops (comma separated)" value={form.crops} onChange={(e) => setForm({ ...form, crops: e.target.value })} style={inputStyle} />
        <button type="submit" style={{ padding: '10px 20px', background: '#2d5016', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer' }}>Create Profile</button>
      </form>
    </div>
  );
}

function FarmerProducts({ hasProfile }) {
  const [products, setProducts] = useState([]);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.get('/farmer/products').then((r) => setProducts(r.data.products || [])).catch(() => setProducts([]));
  }, []);

  return (
    <div>
      <h2>My Products</h2>
      {products.length === 0 ? (
        <p style={{ color: '#888' }}>No products. Add your first product below.</p>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {products.map((p) => (
            <div key={p._id} style={{ background: '#fff', padding: 16, borderRadius: 8, boxShadow: '0 2px 6px rgba(0,0,0,0.06)' }}>
              {p.name} - ₹{p.price}/{p.unit || 'kg'} | Stock: {p.quantity}
            </div>
          ))}
        </div>
      )}
      <Link to="/farmer/add-product" style={{ display: 'inline-block', marginTop: 16, padding: '10px 20px', background: '#2d5016', color: '#fff', borderRadius: 8, textDecoration: 'none' }}>+ Add Product</Link>
    </div>
  );
}

function AddProduct() {
  const [form, setForm] = useState({ name: '', category: 'vegetables', price: '', quantity: '', unit: 'kg', description: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/farmer/products', form);
      alert('Product added!');
      window.location.href = '/farmer';
    } catch (err) {
      alert(err.response?.data?.message || 'Failed');
    }
  };

  const inputStyle = { width: '100%', padding: 10, marginBottom: 12, border: '1px solid #ddd', borderRadius: 8 };
  return (
    <div>
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: 400 }}>
        <input placeholder="Product name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required style={inputStyle} />
        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} style={inputStyle}>
          <option value="vegetables">Vegetables</option>
          <option value="fruits">Fruits</option>
          <option value="grains">Grains</option>
          <option value="dairy">Dairy</option>
          <option value="spices">Spices</option>
          <option value="organic">Organic</option>
          <option value="other">Other</option>
        </select>
        <input type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required style={inputStyle} />
        <input type="number" placeholder="Quantity" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} required style={inputStyle} />
        <input placeholder="Unit (kg, etc)" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} style={inputStyle} />
        <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} style={inputStyle} rows={3} />
        <button type="submit" style={{ padding: '12px 24px', background: '#2d5016', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer' }}>Add Product</button>
      </form>
    </div>
  );
}

function FarmerOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/farmer/orders').then((r) => setOrders(r.data.orders || [])).catch(() => setOrders([]));
  }, []);

  const accept = (id) => {
    api.put(`/farmer/orders/${id}/accept`).then(() => {
      setOrders((o) => o.map((x) => (x._id === id ? { ...x, status: 'accepted' } : x)));
    }).catch((e) => alert(e.response?.data?.message || 'Failed'));
  };
  const reject = (id) => {
    api.put(`/farmer/orders/${id}/reject`, { message: 'Rejected' }).then(() => {
      setOrders((o) => o.map((x) => (x._id === id ? { ...x, status: 'rejected' } : x)));
    }).catch((e) => alert(e.response?.data?.message || 'Failed'));
  };

  return (
    <div>
      <h2>Orders</h2>
      {orders.length === 0 ? <p style={{ color: '#888' }}>No orders</p> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {orders.map((o) => (
            <div key={o._id} style={{ background: '#fff', padding: 16, borderRadius: 8, boxShadow: '0 2px 6px rgba(0,0,0,0.06)' }}>
              <div>Order #{o._id?.slice(-6)} - {o.status} - ₹{o.totalPrice}</div>
              <div>Buyer: {o.buyerId?.name}</div>
              {o.status === 'pending' && (
                <div style={{ marginTop: 8 }}>
                  <button onClick={() => accept(o._id)} style={{ marginRight: 8, padding: '6px 12px', background: '#2e7d32', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Accept</button>
                  <button onClick={() => reject(o._id)} style={{ padding: '6px 12px', background: '#c62828', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Reject</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function FarmerDashboard() {
  const [hasProfile, setHasProfile] = useState(null);

  useEffect(() => {
    api.get('/auth/me').then((r) => {
      setHasProfile(!!r.data.farmerProfile);
    }).catch(() => setHasProfile(false));
  }, []);

  const linkStyle = { marginRight: 16, color: '#2d5016', textDecoration: 'none' };

  if (hasProfile === null) return <div style={{ padding: 40, textAlign: 'center' }}>Loading...</div>;

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
      <h1>Farmer Dashboard</h1>
      {!hasProfile && (
        <CreateFarmerProfile onDone={() => setHasProfile(true)} />
      )}
      <nav style={{ marginBottom: 24 }}>
        <Link to="/farmer" style={linkStyle}>Products</Link>
        <Link to="/farmer/add-product" style={linkStyle}>Add Product</Link>
        <Link to="/farmer/orders" style={linkStyle}>Orders</Link>
      </nav>
      <Routes>
        <Route path="/" element={<FarmerProducts hasProfile={hasProfile} />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/orders" element={<FarmerOrders />} />
      </Routes>
    </div>
  );
}
