import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    api.get(`/products/${id}`).then((r) => setProduct(r.data.product)).catch(() => setProduct(null));
  }, [id]);

  const handleAddToCart = () => {
    if (!user || user.role !== 'buyer') return alert('Login as buyer to add to cart');
    addToCart({
      productId: product._id,
      farmerId: product.farmerId?._id || product.farmerId,
      name: product.name,
      price: product.price,
      unit: product.unit || 'kg',
      quantity,
    });
    alert('Added to cart!');
  };

  if (!product) return <div style={{ padding: 40, textAlign: 'center' }}>Loading...</div>;

  const farmerId = product.farmerId?._id || product.farmerId;

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 24, display: 'flex', gap: 32, flexWrap: 'wrap' }}>
      <div style={{ flex: 1, minWidth: 280 }}>
        <div style={{ height: 300, background: '#e8f5e9', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80 }}>🥬</div>
      </div>
      <div style={{ flex: 1, minWidth: 280 }}>
        <h1 style={{ marginBottom: 8 }}>{product.name}</h1>
        <div style={{ fontSize: 28, color: '#2d5016', fontWeight: 700, marginBottom: 16 }}>₹{product.price}/{product.unit || 'kg'}</div>
        <p style={{ color: '#666', marginBottom: 16 }}>{product.description || 'Fresh farm produce.'}</p>
        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Stock:</strong> {product.quantity} {product.unit || 'kg'}</p>
        <p><strong>Farmer:</strong> {product.farmerId?.name || 'N/A'}</p>
        {user?.role === 'buyer' && product.isAvailable && (
          <div style={{ marginTop: 24 }}>
            <label style={{ marginRight: 8 }}>Quantity: </label>
            <input
              type="number"
              min={1}
              max={product.quantity}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              style={{ width: 60, padding: 8, marginRight: 12 }}
            />
            <button
              onClick={handleAddToCart}
              style={{
                background: '#2d5016',
                color: '#fff',
                border: 'none',
                padding: '12px 24px',
                borderRadius: 8,
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              Add to Cart
            </button>
          </div>
        )}
        <Link to="/marketplace" style={{ display: 'inline-block', marginTop: 20, color: '#2d5016' }}>← Back to Marketplace</Link>
      </div>
    </div>
  );
}
