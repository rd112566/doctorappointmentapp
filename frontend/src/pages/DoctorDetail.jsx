import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function DoctorDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [form, setForm] = useState({ date: '', timeSlot: '', reason: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get(`/doctors/${id}`).then(({ data }) => setDoctor(data)).catch(() => setDoctor(null));
  }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    if (user.role !== 'patient') {
      setError('Only patients can book appointments');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');
    try {
      await api.post('/appointments', {
        doctorId: id,
        date: form.date,
        timeSlot: form.timeSlot,
        reason: form.reason,
      });
      setMessage('Appointment booked successfully! Check notifications for updates.');
      setForm({ date: '', timeSlot: '', reason: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  if (!doctor) {
    return (
      <div className="container page">
        <div className="empty-state">Doctor not found. <Link to="/doctors">Back to list</Link></div>
      </div>
    );
  }

  return (
    <div className="container page">
      <Link to="/doctors" className="back-link">&larr; Back to doctors</Link>

      <div className="detail-grid">
        <section className="detail-card">
          <div className="doctor-avatar large">{doctor.user.name.charAt(0)}</div>
          <h1>{doctor.user.name}</h1>
          <p className="specialty">{doctor.specialty}</p>
          <p className="muted">{doctor.qualification}</p>
          <div className="detail-stats">
            <div><strong>{doctor.experience}</strong><span>Years</span></div>
            <div><strong>{doctor.rating.toFixed(1)}</strong><span>Rating</span></div>
            <div><strong>${doctor.consultationFee}</strong><span>Fee</span></div>
          </div>
          <p><strong>Hospital:</strong> {doctor.hospital}</p>
          <p><strong>Location:</strong> {doctor.location}</p>
          <p><strong>Available days:</strong> {doctor.availableDays.join(', ')}</p>
          <p className="bio">{doctor.bio}</p>
        </section>

        <section className="detail-card booking-card">
          <h2>Book Appointment</h2>
          {message && <div className="alert alert-success">{message}</div>}
          {error && <div className="alert alert-error">{error}</div>}

          {!user ? (
            <p>Please <Link to="/login">login</Link> as a patient to book an appointment.</p>
          ) : user.role !== 'patient' ? (
            <p className="muted">Switch to a patient account to book appointments.</p>
          ) : (
            <form onSubmit={handleBook} className="form">
              <label>
                Date
                <input
                  type="date"
                  value={form.date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  required
                />
              </label>
              <label>
                Time Slot
                <select
                  value={form.timeSlot}
                  onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
                  required
                >
                  <option value="">Select a time</option>
                  {doctor.availableTimeSlots.map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </label>
              <label>
                Reason for visit
                <textarea
                  rows={3}
                  value={form.reason}
                  onChange={(e) => setForm({ ...form, reason: e.target.value })}
                  placeholder="Describe your symptoms or reason for visit"
                />
              </label>
              <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                {loading ? 'Booking...' : 'Book Appointment'}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
