import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Marketplace() {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({ search: '', category: '', sort: 'newest', page: 1 });
  const [pagination, setPagination] = useState({});
  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.search) params.append('search', filters.search);
    if (filters.category) params.append('category', filters.category);
    if (filters.sort) params.append('sort', filters.sort);
    params.append('page', filters.page);
    api.get(`/products?${params}`).then((r) => {
      setProducts(r.data.products || []);
      setPagination(r.data.pagination || {});
    }).catch(() => setProducts([]));
  }, [filters]);

  const add = (p) => {
    if (!user || user.role !== 'buyer') return alert('Login as buyer to add to cart');
    addToCart({
      productId: p._id,
      farmerId: p.farmerId?._id || p.farmerId,
      name: p.name,
      price: p.price,
      unit: p.unit || 'kg',
      quantity: 1,
    });
    alert('Added to cart!');
  };

  const cardStyle = {
    background: '#fff',
    borderRadius: 12,
    padding: 20,
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    textDecoration: 'none',
    color: '#333',
  };
  const btnStyle = {
    background: '#2d5016',
    color: '#fff',
    border: 'none',
    padding: '8px 16px',
    borderRadius: 8,
    cursor: 'pointer',
    marginTop: 8,
  };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
      <h1 style={{ marginBottom: 24 }}>Marketplace</h1>
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        <input
          placeholder="Search products..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })}
          style={{ padding: 10, flex: 1, minWidth: 180, border: '1px solid #ddd', borderRadius: 8 }}
        />
        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value, page: 1 })}
          style={{ padding: 10, border: '1px solid #ddd', borderRadius: 8 }}
        >
          <option value="">All categories</option>
          <option value="vegetables">Vegetables</option>
          <option value="fruits">Fruits</option>
          <option value="grains">Grains</option>
          <option value="dairy">Dairy</option>
          <option value="spices">Spices</option>
          <option value="organic">Organic</option>
          <option value="other">Other</option>
        </select>
        <select
          value={filters.sort}
          onChange={(e) => setFilters({ ...filters, sort: e.target.value, page: 1 })}
          style={{ padding: 10, border: '1px solid #ddd', borderRadius: 8 }}
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
        {products.map((p) => (
          <div key={p._id} style={cardStyle}>
            <Link to={`/product/${p._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{ height: 120, background: '#e8f5e9', borderRadius: 8, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>🥬</div>
              <div style={{ fontWeight: 600 }}>{p.name}</div>
              <div style={{ color: '#2d5016', fontWeight: 700 }}>₹{p.price}/{p.unit || 'kg'}</div>
              <div style={{ fontSize: 12, color: '#666' }}>Stock: {p.quantity} {p.unit || 'kg'}</div>
              <div style={{ fontSize: 12, color: '#666' }}>by {p.farmerId?.name || 'Farmer'}</div>
            </Link>
            {user?.role === 'buyer' && p.isAvailable && (
              <button onClick={() => add(p)} style={btnStyle}>Add to Cart</button>
            )}
          </div>
        ))}
      </div>
      {products.length === 0 && <p style={{ textAlign: 'center', color: '#888', padding: 40 }}>No products found</p>}
      {pagination.pages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 24 }}>
          <button
            disabled={filters.page <= 1}
            onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
            style={{ padding: '8px 16px', cursor: filters.page <= 1 ? 'not-allowed' : 'pointer' }}
          >Previous</button>
          <span>Page {filters.page} of {pagination.pages}</span>
          <button
            disabled={filters.page >= pagination.pages}
            onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
            style={{ padding: '8px 16px', cursor: filters.page >= pagination.pages ? 'not-allowed' : 'pointer' }}
          >Next</button>
        </div>
      )}
    </div>
  );
}
