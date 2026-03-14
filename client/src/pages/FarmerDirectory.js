import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function FarmerDirectory() {
  const [farmers, setFarmers] = useState([]);
  const [filters, setFilters] = useState({ search: '', crop: '', pincode: '', page: 1 });

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.search) params.append('search', filters.search);
    if (filters.crop) params.append('crop', filters.crop);
    if (filters.pincode) params.append('pincode', filters.pincode);
    params.append('page', filters.page);
    api.get(`/farmers?${params}`).then((r) => setFarmers(r.data.farmers || [])).catch(() => setFarmers([]));
  }, [filters]);

  const cardStyle = {
    background: '#fff',
    borderRadius: 12,
    padding: 24,
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  };

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 24px' }}>
      <h1 style={{ marginBottom: 24 }}>Farmer Directory</h1>
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        <input
          placeholder="Search by name..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })}
          style={{ padding: 10, flex: 1, minWidth: 150, border: '1px solid #ddd', borderRadius: 8 }}
        />
        <input
          placeholder="Crop type"
          value={filters.crop}
          onChange={(e) => setFilters({ ...filters, crop: e.target.value, page: 1 })}
          style={{ padding: 10, border: '1px solid #ddd', borderRadius: 8 }}
        />
        <input
          placeholder="Pincode"
          value={filters.pincode}
          onChange={(e) => setFilters({ ...filters, pincode: e.target.value, page: 1 })}
          style={{ padding: 10, border: '1px solid #ddd', borderRadius: 8 }}
        />
      </div>
      <div style={{ display: 'grid', gap: 16 }}>
        {farmers.map((f) => (
          <div key={f._id} style={cardStyle}>
            <div style={{ fontWeight: 600, fontSize: 18 }}>{f.userId?.name || f.name}</div>
            {f.farmName && <div style={{ color: '#2d5016', marginTop: 4 }}>🏠 {f.farmName}</div>}
            {f.crops?.length > 0 && <div style={{ marginTop: 8 }}>Crops: {f.crops.join(', ')}</div>}
            {f.description && <p style={{ marginTop: 8, color: '#666' }}>{f.description}</p>}
            {f.farmLocation?.pincode && <div style={{ fontSize: 12, color: '#888' }}>Pincode: {f.farmLocation.pincode}</div>}
          </div>
        ))}
      </div>
      {farmers.length === 0 && <p style={{ textAlign: 'center', color: '#888', padding: 40 }}>No farmers found</p>}
    </div>
  );
}
