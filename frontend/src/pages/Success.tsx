import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../lib/axios';

const Success = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const params = new URLSearchParams(location.search);
        const sessionId = params.get('session_id');

        if (!sessionId) {
          navigate('/');
          return;
        }

        // Call our new backend endpoint to confirm
        await api.post('/orders/confirm', { session_id: sessionId });
        setStatus('success');
        
        // Redirect to dashboard after 3 seconds
        setTimeout(() => navigate('/'), 3000);
        
      } catch (err) {
        console.error(err);
        setStatus('error');
      }
    };

    verifyPayment();
  }, [location, navigate]);

  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      {status === 'loading' && <h1>Processing Payment...</h1>}
      
      {status === 'success' && (
        <div style={{ color: 'green' }}>
          <h1>Payment Successful! 🎉</h1>
          <p>Your course has been unlocked. Redirecting...</p>
        </div>
      )}
      
      {status === 'error' && (
        <div style={{ color: 'red' }}>
          <h1>Something went wrong.</h1>
          <p>Please contact support.</p>
        </div>
      )}
    </div>
  );
};

export default Success;