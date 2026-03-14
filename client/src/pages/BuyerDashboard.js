import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function BuyerDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/buyer').then((r) => setOrders(r.data.orders || [])).catch(() => setOrders([])).finally(() => setLoading(false));
  }, []);

  const statusColor = (s) => {
    const m = { pending: '#f9a825', accepted: '#2e7d32', rejected: '#c62828', delivered: '#1565c0', in_transit: '#1565c0', cancelled: '#888' };
    return m[s] || '#666';
  };

  if (loading) return <div style={{ padding: 40, textAlign: 'center' }}>Loading...</div>;

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
      <h1 style={{ marginBottom: 24 }}>My Orders</h1>
      <Link to="/marketplace" style={{ display: 'inline-block', marginBottom: 20, color: '#2d5016' }}>← Continue Shopping</Link>
      {orders.length === 0 ? (
        <p style={{ color: '#888', padding: 40, textAlign: 'center' }}>No orders yet</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {orders.map((o) => (
            <div key={o._id} style={{ background: '#fff', borderRadius: 12, padding: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: 12 }}>
                <span style={{ fontWeight: 600 }}>Order #{o._id?.slice(-6)}</span>
                <span style={{ background: statusColor(o.status), color: '#fff', padding: '4px 10px', borderRadius: 6, fontSize: 12 }}>{o.status}</span>
              </div>
              <div style={{ fontSize: 14, color: '#666' }}>Farmer: {o.farmerId?.name}</div>
              <div style={{ marginTop: 8 }}>
                {o.products?.map((p, i) => (
                  <div key={i}>{p.name} x {p.quantity} - ₹{p.price * p.quantity}</div>
                ))}
              </div>
              <div style={{ marginTop: 12, fontWeight: 700 }}>Total: ₹{o.totalPrice}</div>
              <Link to={`/orders`} style={{ display: 'inline-block', marginTop: 12, color: '#2d5016', fontSize: 14 }}>View Details</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
