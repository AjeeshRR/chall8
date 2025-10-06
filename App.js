import React from 'react';
import CropDashboard from './Components/CropDashboard';
import './App.css';
const initialCrops = [
{ name: 'Tomato', type: 'Vegetables', status: 'Growing' },
{ name: 'Apple', type: 'Fruits', status: 'Planted' },

{ name: 'Wheat', type: 'Grains', status: 'Harvested' },
{ name: 'Carrot', type: 'Vegetables', status: 'Growing' },
{ name: 'Banana', type: 'Fruits', status: 'Growing' },
];
export default function App() {
return <CropDashboard crops={initialCrops} />;
}
