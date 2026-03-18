import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { state } = useAuth(); // state.user should be null when logged out
  const location = useLocation();

  // Log user info
  console.log('Auth state:', state);
  console.log('User info:', state.user);

  const isActive = (path) => (location.pathname === path ? 'active' : '');

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link className={isActive('/')} to="/">Home</Link>
        {state.user?.role === 'admin' && (
          <Link className={isActive('/admin')} to="/admin">Admin</Link>
        )}
      </div>
      <div className="nav-right">
        {state.user ? (
          <Link className={isActive('/logout')} to="/logout">Logout</Link>
        ) : (
          <>
            <Link className={isActive('/signup')} to="/signup">Signup</Link>
            <Link className={isActive('/signin')} to="/signin">Signin</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;