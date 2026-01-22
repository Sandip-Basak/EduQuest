import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const GoogleCallback = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!location.search) return;

    const fetchUserData = async () => {
      try {
        const params = new URLSearchParams(location.search);
        const accessToken = params.get('access_token');

        const res = await fetch(`http://localhost:1337/api/auth/google/callback?access_token=${accessToken}`);
        const data = await res.json();

        if (data.jwt) {
          localStorage.setItem('jwt', data.jwt);
          localStorage.setItem('user', JSON.stringify(data.user));
          window.location.href = '/';
        } else {
          console.error("No JWT returned");
          navigate('/login');
        }
      } catch (err) {
        console.error("Login Error:", err);
        navigate('/login');
      }
    };

    fetchUserData();
  }, [location, navigate]);

  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        <p className="text-muted-foreground">Finalizing secure login...</p>
      </div>
    </div>
  );
};

export default GoogleCallback;