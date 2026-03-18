import { useState } from 'react';
import { signin } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // import context
import './Auth.css';
import Navbar from '../components/Navbar';
import {jwtDecode} from 'jwt-decode'; // make sure it's the named import

const Signin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setState } = useAuth(); // get setState from context

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await signin({ email, password });
      const token = res.data.token;

      localStorage.setItem('token', token); // save token
      console.log('Signin success:', res.data);

      // Decode token and update Auth context immediately
      const decoded = jwtDecode(token);
      setState({ user: { _id: decoded.userId, role: decoded.role } });

      alert('Signin successful!');
      navigate('/'); // redirect to home
    } catch (err) {
      console.error('Signin error:', err);
      alert('Failed to signin. Check console.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="auth-container">
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>Sign In</h2>
          <label>
            Email:
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label>
            Password:
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </>
  );
};

export default Signin;