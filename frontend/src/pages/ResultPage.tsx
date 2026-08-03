import { useLocation, useNavigate } from 'react-router-dom';

export default function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const price = location.state?.price;

  if (!price) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>No prediction data found!</h2>
        <button onClick={() => navigate('/')}>Go Back to Form</button>
      </div>
    );
  }

  // تنسيق السعر (بالـ Lacs وبالروبية الهندية)
  const formattedPrice = `${(price / 1e5).toFixed(2)} Lacs (${price.toLocaleString()} Rupees)`;

  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>Estimated Property Price</h1>
      <h2 style={{ color: 'green', fontSize: '2.5rem', margin: '20px 0' }}>
        {formattedPrice}
      </h2>
      <button 
        onClick={() => navigate('/')} 
        style={{ padding: '10px 20px', background: 'blue', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px' }}
      >
        Predict Another Property
      </button>
    </div>
  );
}