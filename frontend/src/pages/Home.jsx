import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="home">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">Healthcare Booking Platform</span>
            <h1>Book trusted doctors in minutes</h1>
            <p>
              Find specialists, schedule appointments, upload medical documents securely, and stay
              updated with real-time notifications — all in one place.
            </p>
            <div className="hero-actions">
              <Link to="/doctors" className="btn btn-primary btn-lg">
                Browse Doctors
              </Link>
              {!user && (
                <Link to="/register" className="btn btn-outline btn-lg">
                  Create Account
                </Link>
              )}
              {user && (
                <Link to="/dashboard" className="btn btn-outline btn-lg">
                  Go to Dashboard
                </Link>
              )}
            </div>
          </div>
          <div className="hero-card">
            <div className="stat-grid">
              <div className="stat-card">
                <strong>500+</strong>
                <span>Verified Doctors</span>
              </div>
              <div className="stat-card">
                <strong>24/7</strong>
                <span>Online Booking</span>
              </div>
              <div className="stat-card">
                <strong>Secure</strong>
                <span>Document Upload</span>
              </div>
              <div className="stat-card">
                <strong>Instant</strong>
                <span>Notifications</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features section">
        <div className="container">
          <h2>Built for patients, doctors & administrators</h2>
          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-icon patient">P</div>
              <h3>For Patients</h3>
              <p>Search doctors by specialty, book time slots, upload reports, and track appointments.</p>
            </article>
            <article className="feature-card">
              <div className="feature-icon doctor">D</div>
              <h3>For Doctors</h3>
              <p>Manage your schedule, confirm bookings, and update appointment status efficiently.</p>
            </article>
            <article className="feature-card">
              <div className="feature-icon admin">A</div>
              <h3>For Admins</h3>
              <p>Oversee users, monitor appointments, and approve doctor profiles from one dashboard.</p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
