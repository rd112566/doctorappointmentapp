import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();

  const cards = {
    patient: [
      { title: 'Find Doctors', desc: 'Browse specialists and book appointments', to: '/doctors', cta: 'Browse' },
      { title: 'My Appointments', desc: 'Track upcoming and past visits', to: '/appointments', cta: 'View' },
      { title: 'Documents', desc: 'Upload and manage medical records', to: '/documents', cta: 'Manage' },
      { title: 'Notifications', desc: 'Stay updated on appointment changes', to: '/notifications', cta: 'Open' },
    ],
    doctor: [
      { title: 'My Schedule', desc: 'Review and manage patient bookings', to: '/doctor/schedule', cta: 'Open' },
      { title: 'Appointments', desc: 'Confirm, complete, or update visits', to: '/appointments', cta: 'Manage' },
      { title: 'Notifications', desc: 'New booking alerts and updates', to: '/notifications', cta: 'View' },
    ],
    admin: [
      { title: 'Admin Panel', desc: 'Platform overview and user management', to: '/admin', cta: 'Open' },
      { title: 'All Appointments', desc: 'Monitor bookings across the system', to: '/appointments', cta: 'View' },
      { title: 'Notifications', desc: 'System alerts and activity', to: '/notifications', cta: 'View' },
    ],
  };

  const roleCards = cards[user?.role] || cards.patient;

  return (
    <div className="container page">
      <div className="page-header">
        <h1>Welcome, {user?.name}</h1>
        <p className="muted">Your {user?.role} dashboard — manage healthcare activities in one place</p>
      </div>

      <div className="dashboard-grid">
        {roleCards.map((card) => (
          <article key={card.title} className="dashboard-card">
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
            <Link to={card.to} className="btn btn-primary btn-sm">{card.cta}</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
