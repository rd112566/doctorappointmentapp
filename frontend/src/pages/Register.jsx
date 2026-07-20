import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState('patient');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    specialty: '',
    qualification: '',
    experience: '',
    hospital: '',
    location: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone,
        role,
      };
      if (role === 'doctor') {
        Object.assign(payload, {
          specialty: form.specialty,
          qualification: form.qualification,
          experience: Number(form.experience) || 0,
          hospital: form.hospital,
          location: form.location,
        });
      }
      await register(payload);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card auth-card-wide">
        <h1>Create your account</h1>
        <p className="muted">Join as a patient or register as a healthcare provider</p>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="role-toggle">
          <button
            type="button"
            className={role === 'patient' ? 'active' : ''}
            onClick={() => setRole('patient')}
          >
            Patient
          </button>
          <button
            type="button"
            className={role === 'doctor' ? 'active' : ''}
            onClick={() => setRole('doctor')}
          >
            Doctor
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-grid">
            <label>
              Full Name
              <input name="name" value={form.name} onChange={handleChange} required />
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={handleChange} required />
            </label>
            <label>
              Phone
              <input name="phone" value={form.phone} onChange={handleChange} />
            </label>
            <label>
              Password
              <input type="password" name="password" value={form.password} onChange={handleChange} minLength={6} required />
            </label>
          </div>

          {role === 'doctor' && (
            <div className="form-grid">
              <label>
                Specialty
                <input name="specialty" value={form.specialty} onChange={handleChange} required />
              </label>
              <label>
                Qualification
                <input name="qualification" value={form.qualification} onChange={handleChange} />
              </label>
              <label>
                Experience (years)
                <input type="number" name="experience" value={form.experience} onChange={handleChange} />
              </label>
              <label>
                Hospital
                <input name="hospital" value={form.hospital} onChange={handleChange} />
              </label>
              <label className="full-width">
                Location
                <input name="location" value={form.location} onChange={handleChange} />
              </label>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
