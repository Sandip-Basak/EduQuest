import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const GoogleCallback = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!location.search) return;

    // Fetch the full callback URL from Strapi manually to see the user object
    const fetchUserData = async () => {
      try {
        const params = new URLSearchParams(location.search);
        const accessToken = params.get('access_token');
        
        // We use the access_token to ask Strapi for the final JWT + User
        const res = await fetch(`http://localhost:1337/api/auth/google/callback?access_token=${accessToken}`);
        const data = await res.json();

        // console.log("Strapi Auth Response:", data); // <--- CHECK THIS IN CONSOLE

        if (data.jwt) {
          localStorage.setItem('jwt', data.jwt);
          localStorage.setItem('user', JSON.stringify(data.user)); // Save basic user info
          window.location.href = '/';
        } else {
          console.error("No JWT returned");
        }
      } catch (err) {
        console.error("Login Error:", err);
      }
    };

    fetchUserData();
  }, [location, navigate]);

  return <div>Finalizing login...</div>;
};

export default GoogleCallback;