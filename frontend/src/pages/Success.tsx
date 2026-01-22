import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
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

        await api.post('/orders/confirm', { session_id: sessionId });
        setStatus('success');

        setTimeout(() => navigate('/'), 3000);

      } catch (err) {
        console.error(err);
        setStatus('error');
      }
    };

    verifyPayment();
  }, [location, navigate]);

  return (
    <div className="flex h-[80vh] items-center justify-center">
      <Card className="w-full max-w-md text-center border-none shadow-none">
        <CardHeader>
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            {status === 'loading' ? (
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-green-600 border-t-transparent" />
            ) : status === 'success' ? (
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            ) : (
              <AlertCircle className="h-10 w-10 text-red-600" />
            )}
          </div>
          <CardTitle className="text-2xl">
            {status === 'loading' && 'Processing Payment...'}
            {status === 'success' && 'Payment Successful!'}
            {status === 'error' && 'Something went wrong'}
          </CardTitle>
          <CardDescription className="text-lg mt-2">
            {status === 'success' && 'Your course has been unlocked. Redirecting...'}
            {status === 'error' && 'Please contact support.'}
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
};

export default Success;