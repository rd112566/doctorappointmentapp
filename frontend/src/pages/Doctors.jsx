import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [filters, setFilters] = useState({ search: '', specialty: '', location: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctors = async () => {
      setLoading(true);
      try {
        const params = {};
        if (filters.search) params.search = filters.search;
        if (filters.specialty) params.specialty = filters.specialty;
        if (filters.location) params.location = filters.location;
        const { data } = await api.get('/doctors', { params });
        setDoctors(data);
      } catch {
        setDoctors([]);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchDoctors, 300);
    return () => clearTimeout(timer);
  }, [filters]);

  return (
    <div className="container page">
      <div className="page-header">
        <div>
          <h1>Find a Doctor</h1>
          <p className="muted">Browse verified healthcare providers and book appointments online</p>
        </div>
      </div>

      <div className="filters-bar">
        <input
          placeholder="Search by name, specialty, or hospital..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
        <input
          placeholder="Specialty"
          value={filters.specialty}
          onChange={(e) => setFilters({ ...filters, specialty: e.target.value })}
        />
        <input
          placeholder="Location"
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
        />
      </div>

      {loading ? (
        <div className="page-center"><div className="loader" /></div>
      ) : doctors.length === 0 ? (
        <div className="empty-state">No doctors found. Try adjusting your filters.</div>
      ) : (
        <div className="doctor-grid">
          {doctors.map((doctor) => (
            <article key={doctor._id} className="doctor-card">
              <div className="doctor-avatar">{doctor.user.name.charAt(0)}</div>
              <div className="doctor-info">
                <h3>{doctor.user.name}</h3>
                <p className="specialty">{doctor.specialty}</p>
                <p className="muted">{doctor.hospital} · {doctor.location}</p>
                <div className="doctor-meta">
                  <span>{doctor.experience} yrs exp</span>
                  <span>★ {doctor.rating.toFixed(1)}</span>
                  <span>${doctor.consultationFee}</span>
                </div>
                <Link to={`/doctors/${doctor._id}`} className="btn btn-primary btn-sm">
                  View & Book
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
