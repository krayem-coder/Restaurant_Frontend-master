import { useEffect } from 'react';
import { logout as apiLogout } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Logout = () => {
  const navigate = useNavigate();
  const { setState } = useAuth(); // use setState instead of dispatch

  useEffect(() => {
    const performLogout = async () => {
      try {
        await apiLogout(); // optional backend logout
      } catch (err) {
        console.error('Logout error:', err);
      }

      localStorage.removeItem('token'); // remove token
      setState({ user: null }); // reset auth state
      navigate('/signin'); // redirect to signin
    };

    performLogout();
  }, [setState, navigate]);

  return <p>Logging out...</p>;
};

export default Logout;