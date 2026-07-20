import { useEffect, useState } from 'react';
import api from '../api/client';

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    Promise.all([
      api.get('/admin/stats'),
      api.get('/admin/users'),
      api.get('/admin/doctors'),
    ]).then(([statsRes, usersRes, doctorsRes]) => {
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setDoctors(doctorsRes.data);
    });
  }, []);

  const approveDoctor = async (id) => {
    await api.patch(`/admin/doctors/${id}/approve`);
    const { data } = await api.get('/admin/doctors');
    setDoctors(data);
  };

  if (!stats) {
    return <div className="container page"><div className="page-center"><div className="loader" /></div></div>;
  }

  return (
    <div className="container page">
      <div className="page-header">
        <h1>Admin Dashboard</h1>
        <p className="muted">Monitor platform activity and manage users</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card admin-stat"><strong>{stats.patients}</strong><span>Patients</span></div>
        <div className="stat-card admin-stat"><strong>{stats.doctors}</strong><span>Doctors</span></div>
        <div className="stat-card admin-stat"><strong>{stats.appointments}</strong><span>Appointments</span></div>
        <div className="stat-card admin-stat"><strong>{stats.pendingAppointments}</strong><span>Pending</span></div>
        <div className="stat-card admin-stat"><strong>{stats.documents}</strong><span>Documents</span></div>
      </div>

      <section className="section-block">
        <h2>Registered Users</h2>
        <div className="table-card">
          <table>
            <thead>
              <tr><th>Name</th><th>Email</th><th>Role</th><th>Phone</th></tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td><span className="badge badge-info">{u.role}</span></td>
                  <td>{u.phone || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-block">
        <h2>Doctor Profiles</h2>
        <div className="table-card">
          <table>
            <thead>
              <tr><th>Name</th><th>Specialty</th><th>Hospital</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {doctors.map((d) => (
                <tr key={d._id}>
                  <td>{d.user.name}</td>
                  <td>{d.specialty}</td>
                  <td>{d.hospital}</td>
                  <td>
                    <span className={`badge ${d.isApproved ? 'badge-success' : 'badge-warning'}`}>
                      {d.isApproved ? 'Approved' : 'Pending'}
                    </span>
                  </td>
                  <td>
                    {!d.isApproved && (
                      <button type="button" className="btn btn-sm btn-primary" onClick={() => approveDoctor(d._id)}>
                        Approve
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
