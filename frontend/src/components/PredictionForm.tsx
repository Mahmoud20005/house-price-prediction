import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { predictPrice } from '../api/predictionClient';
import type { PredictionRequest } from '../types/prediction';
import locations from '../locations.json';

export default function PredictionForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState<PredictionRequest>({
    location_grouped: locations[0] || 'thane',
    carpet_area_sqft: 500,
    floor_num: 1,
    bathroom: 1,
    balcony: 0,
    Furnishing: 'Unfurnished',
    Transaction: 'Resale',
    Ownership: 'Freehold',
    facing: 'East'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: ['carpet_area_sqft', 'floor_num', 'bathroom', 'balcony'].includes(name) 
              ? Number(value) 
              : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Client-side validation: area > 0
    if (formData.carpet_area_sqft <= 0) {
      setError('Carpet area must be greater than 0');
      return;
    }

    setError('');
    setLoading(true);
    
    try {
      const result = await predictPrice(formData);
      // الانتقال لصفحة النتيجة مع تمرير السعر المتوقع
      navigate('/result', { state: { price: result.predicted_price } });
    } catch (err) {
      setError('Failed to connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', padding: '20px' }}>
      <h2>Predict House Price</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <label>
          Location:
          <select name="location_grouped" value={formData.location_grouped} onChange={handleChange} style={{ width: '100%' }}>
            {locations.map((loc: string) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </label>

        <label>
          Carpet Area (sqft):
          <input type="number" name="carpet_area_sqft" value={formData.carpet_area_sqft} onChange={handleChange} required style={{ width: '100%' }} />
        </label>

        <label>
          Floor Number:
          <input type="number" name="floor_num" value={formData.floor_num} onChange={handleChange} required style={{ width: '100%' }} />
        </label>

        <label>
          Bathrooms:
          <input type="number" name="bathroom" value={formData.bathroom} onChange={handleChange} required style={{ width: '100%' }} />
        </label>

        <label>
          Balconies:
          <input type="number" name="balcony" value={formData.balcony} onChange={handleChange} required style={{ width: '100%' }} />
        </label>

        <label>
          Furnishing:
          <select name="Furnishing" value={formData.Furnishing} onChange={handleChange} style={{ width: '100%' }}>
            <option value="Unfurnished">Unfurnished</option>
            <option value="Semi-Furnished">Semi-Furnished</option>
            <option value="Furnished">Furnished</option>
          </select>
        </label>

        <label>
          Transaction:
          <select name="Transaction" value={formData.Transaction} onChange={handleChange} style={{ width: '100%' }}>
            <option value="Resale">Resale</option>
            <option value="New Property">New Property</option>
          </select>
        </label>

        <label>
          Ownership:
          <select name="Ownership" value={formData.Ownership} onChange={handleChange} style={{ width: '100%' }}>
            <option value="Freehold">Freehold</option>
            <option value="Co-operative Society">Co-operative Society</option>
          </select>
        </label>

        <label>
          Facing:
          <select name="facing" value={formData.facing} onChange={handleChange} style={{ width: '100%' }}>
            <option value="East">East</option>
            <option value="West">West</option>
            <option value="North">North</option>
            <option value="South">South</option>
          </select>
        </label>

        <button type="submit" disabled={loading} style={{ padding: '10px', background: 'blue', color: 'white', border: 'none', cursor: loading ? 'not-allowed' : 'pointer' }}>
          {loading ? 'Predicting...' : 'Predict Price'}
        </button>
      </form>
    </div>
  );
}