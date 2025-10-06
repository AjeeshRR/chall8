
import React from 'react';
export default function CropList({ crops = [] }) {
if (crops.length === 0) {
return <div className="text-muted">No crops found.</div>;
}
return (
<ul className="list-unstyled m-0">
{crops.map((c) => (

<li key={c.name} className="d-flex justify-content-between py-2 border-
bottom">

<div className="d-flex align-items-center">
<span className="text-success me-2" aria-hidden="true">{'{'}</span>
<span className="fw-semibold">{c.name}</span>
</div>
<div className="text-muted small">
- Type: {c.type} - Status: {c.status}
</div>
</li>
))}
</ul>
);

}
