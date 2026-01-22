import React from 'react';
import { useNavigate } from 'react-router-dom';

const Cancel = () => {
  const navigate = useNavigate();

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '60vh', 
      textAlign: 'center' 
    }}>
      <div style={{ fontSize: '60px', marginBottom: '20px' }}>
        🚫
      </div>
      <h1>Order Cancelled</h1>
      <p style={{ color: '#666', marginBottom: '30px' }}>
        You have not been charged. The checkout process was cancelled.
      </p>
      
      <div style={{ display: 'flex', gap: '20px' }}>
        <button 
          onClick={() => navigate('/')}
          style={{
            padding: '12px 24px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          Return to Dashboard
        </button>
      </div>
    </div>
  );
};

export default Cancel;