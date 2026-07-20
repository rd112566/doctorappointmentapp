import { useEffect, useState } from 'react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

const statusClass = {
  pending: 'badge-warning',
  confirmed: 'badge-success',
  completed: 'badge-info',
  cancelled: 'badge-danger',
};

export default function Appointments() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api
      .get('/appointments/my')
      .then(({ data }) => setAppointments(data))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const updateStatus = async (id, status) => {
    await api.patch(`/appointments/${id}/status`, { status });
    load();
  };

  const cancelAppointment = async (id) => {
    await api.delete(`/appointments/${id}`);
    load();
  };

  return (
    <div className="container page">
      <div className="page-header">
        <h1>{user?.role === 'doctor' ? 'Patient Appointments' : 'My Appointments'}</h1>
        <p className="muted">View and manage your scheduled medical visits</p>
      </div>

      {loading ? (
        <div className="page-center"><div className="loader" /></div>
      ) : appointments.length === 0 ? (
        <div className="empty-state">No appointments yet.</div>
      ) : (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Time</th>
                {user?.role !== 'patient' && <th>Patient</th>}
                {user?.role !== 'doctor' && <th>Doctor</th>}
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt) => (
                <tr key={appt._id}>
                  <td>{appt.date}</td>
                  <td>{appt.timeSlot}</td>
                  {user?.role !== 'patient' && <td>{appt.patient?.name}</td>}
                  {user?.role !== 'doctor' && <td>{appt.doctor?.user?.name}</td>}
                  <td>{appt.reason || '—'}</td>
                  <td><span className={`badge ${statusClass[appt.status]}`}>{appt.status}</span></td>
                  <td className="actions-cell">
                    {user?.role === 'doctor' && appt.status === 'pending' && (
                      <button type="button" className="btn btn-sm btn-primary" onClick={() => updateStatus(appt._id, 'confirmed')}>
                        Confirm
                      </button>
                    )}
                    {user?.role === 'doctor' && appt.status === 'confirmed' && (
                      <button type="button" className="btn btn-sm btn-outline" onClick={() => updateStatus(appt._id, 'completed')}>
                        Complete
                      </button>
                    )}
                    {user?.role === 'admin' && appt.status !== 'cancelled' && (
                      <button type="button" className="btn btn-sm btn-outline" onClick={() => updateStatus(appt._id, 'confirmed')}>
                        Confirm
                      </button>
                    )}
                    {(user?.role === 'patient' || user?.role === 'admin') && appt.status !== 'cancelled' && (
                      <button type="button" className="btn btn-sm btn-danger" onClick={() => cancelAppointment(appt._id)}>
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
