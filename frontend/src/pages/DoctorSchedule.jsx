import { useEffect, useState } from 'react';
import api from '../api/client';

export default function DoctorSchedule() {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({});
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/doctors/me/profile').then(({ data }) => {
      setProfile(data);
      setForm({
        name: data.user.name,
        phone: data.user.phone,
        specialty: data.specialty,
        qualification: data.qualification,
        experience: data.experience,
        hospital: data.hospital,
        location: data.location,
        consultationFee: data.consultationFee,
        bio: data.bio,
        availableDays: data.availableDays.join(', '),
        availableTimeSlots: data.availableTimeSlots.join(', '),
      });
    });
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');
    try {
      const payload = {
        ...form,
        experience: Number(form.experience),
        consultationFee: Number(form.consultationFee),
        availableDays: form.availableDays.split(',').map((d) => d.trim()).filter(Boolean),
        availableTimeSlots: form.availableTimeSlots.split(',').map((t) => t.trim()).filter(Boolean),
      };
      const { data } = await api.put('/doctors/profile', payload);
      setProfile(data);
      setMessage('Profile updated successfully');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (!profile) {
    return <div className="container page"><div className="page-center"><div className="loader" /></div></div>;
  }

  return (
    <div className="container page">
      <div className="page-header">
        <h1>Doctor Profile & Schedule</h1>
        <p className="muted">Update your professional details and availability</p>
      </div>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit} className="detail-card form">
        <div className="form-grid">
          <label>Name<input name="name" value={form.name} onChange={handleChange} /></label>
          <label>Phone<input name="phone" value={form.phone} onChange={handleChange} /></label>
          <label>Specialty<input name="specialty" value={form.specialty} onChange={handleChange} /></label>
          <label>Qualification<input name="qualification" value={form.qualification} onChange={handleChange} /></label>
          <label>Experience<input type="number" name="experience" value={form.experience} onChange={handleChange} /></label>
          <label>Consultation Fee<input type="number" name="consultationFee" value={form.consultationFee} onChange={handleChange} /></label>
          <label>Hospital<input name="hospital" value={form.hospital} onChange={handleChange} /></label>
          <label>Location<input name="location" value={form.location} onChange={handleChange} /></label>
          <label className="full-width">Bio<textarea name="bio" rows={3} value={form.bio} onChange={handleChange} /></label>
          <label className="full-width">Available Days (comma separated)<input name="availableDays" value={form.availableDays} onChange={handleChange} /></label>
          <label className="full-width">Time Slots (comma separated)<input name="availableTimeSlots" value={form.availableTimeSlots} onChange={handleChange} /></label>
        </div>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving...' : 'Save Profile'}
        </button>
      </form>
    </div>
  );
}
