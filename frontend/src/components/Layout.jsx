import { Link } from 'react-router-dom';

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <main className="main-content">{children}</main>
      <footer className="footer">
        <div className="container footer-inner">
          <p>&copy; {new Date().getFullYear()} Book a Doctor. Healthcare made simple.</p>
          <div className="footer-links">
            <Link to="/doctors">Doctors</Link>
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
