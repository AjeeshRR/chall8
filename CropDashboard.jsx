
import React, { useState, useMemo } from 'react';
import CropList from './CropList';
export default function CropDashboard({ crops = [] }) {
const [query, setQuery] = useState('');
const filtered = useMemo(() => {
const q = query.trim().toLowerCase();
if (!q) return crops;
return crops.filter((c) => c.name.toLowerCase().includes(q));
}, [query, crops]);
return (
<div className="container py-5 d-flex justify-content-center">
<div className="card shadow-sm p-4" style={{ maxWidth: 720, width:
'100%' }}>
<h2 className="fw-bold text-uppercase mb-2">Crop Management System</h2>
<hr className="border-2 border-success opacity-100 mt-0" />
<div className="mb-3">
<label className="form-label fw-semibold">Search by Crop Name</label>
<input
type="text"
className="form-control border-success"
placeholder="Search crops..."
value={query}
onChange={(e) => setQuery(e.target.value)}
/>
</div>
<CropList crops={filtered} />
</div>
</div>
);
}
