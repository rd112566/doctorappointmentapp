import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-icon">+</span>
          Book a Doctor
        </Link>

        <nav className="nav-links">
          <NavLink to="/doctors">Find Doctors</NavLink>
          {user && <NavLink to="/dashboard">Dashboard</NavLink>}
          {user?.role === 'patient' && <NavLink to="/appointments">My Appointments</NavLink>}
          {user?.role === 'patient' && <NavLink to="/documents">Documents</NavLink>}
          {user?.role === 'doctor' && <NavLink to="/doctor/schedule">My Schedule</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
          {user && <NavLink to="/notifications">Notifications</NavLink>}
        </nav>

        <div className="nav-actions">
          {user ? (
            <>
              <span className="user-badge">{user.name}</span>
              <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
