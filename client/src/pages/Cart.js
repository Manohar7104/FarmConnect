import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../services/api';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState({ address: '', pincode: '', city: '', phone: '' });
  const [farmVisit, setFarmVisit] = useState({ requested: false });
  const [loading, setLoading] = useState(false);

  const farmers = [...new Map(cart.map((i) => [i.farmerId, i])).keys()];

  const placeOrder = async () => {
    if (!address.address || !address.pincode) return alert('Please fill delivery address and pincode');
    setLoading(true);
    try {
      const productsByFarmer = {};
      cart.forEach((i) => {
        if (!productsByFarmer[i.farmerId]) productsByFarmer[i.farmerId] = [];
        productsByFarmer[i.farmerId].push({
          productId: i.productId,
          farmerId: i.farmerId,
          quantity: i.quantity,
        });
      });
      for (const farmerId of Object.keys(productsByFarmer)) {
        await api.post('/orders', {
          products: productsByFarmer[farmerId],
          deliveryAddress: {
            address: address.address,
            pincode: address.pincode,
            city: address.city,
            phone: address.phone,
          },
          farmVisitRequest: farmers.length === 1 ? farmVisit : { requested: false },
        });
      }
      clearCart();
      alert('Order placed!');
      navigate('/orders');
    } catch (err) {
      alert(err.response?.data?.message || 'Order failed');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div style={{ maxWidth: 600, margin: '40px auto', textAlign: 'center' }}>
        <h2>Your cart is empty</h2>
        <p style={{ color: '#888' }}>Add products from the marketplace</p>
        <button onClick={() => navigate('/marketplace')} style={{ marginTop: 16, padding: '12px 24px', background: '#2d5016', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer' }}>Browse Products</button>
      </div>
    );
  }

  const cardStyle = { background: '#fff', borderRadius: 12, padding: 20, marginBottom: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' };
  const inputStyle = { width: '100%', padding: 10, marginBottom: 12, border: '1px solid #ddd', borderRadius: 8, boxSizing: 'border-box' };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: 24 }}>
      <h1 style={{ marginBottom: 24 }}>Cart</h1>
      {cart.map((i) => (
        <div key={`${i.productId}-${i.farmerId}`} style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <strong>{i.name}</strong> - ₹{i.price}/{i.unit || 'kg'}
            </div>
            <div>
              <input
                type="number"
                min={1}
                value={i.quantity}
                onChange={(e) => updateQuantity(i.productId, i.farmerId, parseInt(e.target.value) || 1)}
                style={{ width: 50, padding: 4, marginRight: 8 }}
              />
              <button onClick={() => removeFromCart(i.productId, i.farmerId)} style={{ background: '#c62828', color: '#fff', border: 'none', padding: 4, borderRadius: 4, cursor: 'pointer' }}>Remove</button>
            </div>
          </div>
          <div style={{ color: '#666', fontSize: 14 }}>Subtotal: ₹{i.price * i.quantity}</div>
        </div>
      ))}
      <div style={cardStyle}>
        <h3>Delivery Address</h3>
        <input placeholder="Full address" value={address.address} onChange={(e) => setAddress({ ...address, address: e.target.value })} style={inputStyle} />
        <input placeholder="Pincode" value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value })} style={inputStyle} />
        <input placeholder="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} style={inputStyle} />
        <input placeholder="Phone" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} style={inputStyle} />
      </div>
      {farmers.length === 1 && (
        <div style={cardStyle}>
          <label>
            <input type="checkbox" checked={farmVisit.requested} onChange={(e) => setFarmVisit({ ...farmVisit, requested: e.target.checked })} />
            Request farm visit
          </label>
        </div>
      )}
      <div style={{ marginTop: 24, fontWeight: 700, fontSize: 20 }}>Total: ₹{cartTotal}</div>
      <p style={{ fontSize: 12, color: '#888' }}>Cash on Delivery</p>
      <button
        onClick={placeOrder}
        disabled={loading}
        style={{
          marginTop: 16,
          padding: '14px 32px',
          background: '#2d5016',
          color: '#fff',
          border: 'none',
          borderRadius: 8,
          cursor: 'pointer',
          fontSize: 16,
        }}
      >
        {loading ? 'Placing...' : 'Place Order'}
      </button>
    </div>
  );
}
