import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="brand">
        <h1>Green Belly Cafe</h1>
        <p>Fresh flavors, friendly service.</p>
      </div>
      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/menu">Menu</NavLink>
        <NavLink to="/cart">Cart</NavLink>
        <NavLink to="/profile">Profile</NavLink>
        {user.isAdmin && <NavLink to="/admin/dashboard">Admin</NavLink>}
      </nav>
      <div className="nav-actions">
        {user.email ? (
          <button className="ghost-button" onClick={logout}>
            Logout
          </button>
        ) : (
          <NavLink to="/login" className="primary-button">
            Sign In
          </NavLink>
        )}
      </div>
    </header>
  );
}

export default Navbar;
