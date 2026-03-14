import React, { useEffect, useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import api from '../services/api';

function DeliveryList() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/delivery/deliveries').then((r) => setOrders(r.data.orders || [])).catch(() => setOrders([]));
  }, []);

  const updateStatus = (id, status) => {
    api.put(`/delivery/deliveries/${id}/status`, { status }).then(() => {
      setOrders((o) => o.map((x) => (x._id === id ? { ...x, status } : x)));
    }).catch((e) => alert(e.response?.data?.message || 'Failed'));
  };

  const statusColor = (s) => ({ assigned: '#f9a825', in_transit: '#1565c0', delivered: '#2e7d32' }[s] || '#666');

  return (
    <div>
      <h2>Assigned Deliveries</h2>
      {orders.length === 0 ? (
        <p style={{ color: '#888' }}>No deliveries assigned</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {orders.map((o) => (
            <div key={o._id} style={{ background: '#fff', padding: 20, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <span style={{ fontWeight: 600 }}>Order #{o._id?.slice(-6)}</span>
                <span style={{ background: statusColor(o.status), color: '#fff', padding: '4px 10px', borderRadius: 6 }}>{o.status}</span>
              </div>
              <div>Buyer: {o.buyerId?.name} - {o.deliveryAddress?.address}, {o.deliveryAddress?.pincode}</div>
              <div>Total: ₹{o.totalPrice}</div>
              {o.status === 'assigned' && (
                <button onClick={() => updateStatus(o._id, 'in_transit')} style={{ marginTop: 8, padding: '8px 16px', background: '#1565c0', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Start Delivery</button>
              )}
              {o.status === 'in_transit' && (
                <button onClick={() => updateStatus(o._id, 'delivered')} style={{ marginTop: 8, padding: '8px 16px', background: '#2e7d32', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Mark Delivered</button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function DeliveryDashboard() {
  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 24 }}>
      <h1>Delivery Partner Dashboard</h1>
      <DeliveryList />
    </div>
  );
}
