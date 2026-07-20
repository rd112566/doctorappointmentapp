import { useEffect, useState } from 'react';
import api from '../api/client';

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api
      .get('/notifications')
      .then(({ data }) => setNotifications(data))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const markRead = async (id) => {
    await api.patch(`/notifications/${id}/read`);
    load();
  };

  const markAllRead = async () => {
    await api.patch('/notifications/read-all');
    load();
  };

  const unread = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="container page">
      <div className="page-header row-between">
        <div>
          <h1>Notifications</h1>
          <p className="muted">{unread} unread notification{unread !== 1 ? 's' : ''}</p>
        </div>
        {unread > 0 && (
          <button type="button" className="btn btn-outline" onClick={markAllRead}>
            Mark all read
          </button>
        )}
      </div>

      {loading ? (
        <div className="page-center"><div className="loader" /></div>
      ) : notifications.length === 0 ? (
        <div className="empty-state">No notifications yet.</div>
      ) : (
        <div className="notification-list">
          {notifications.map((n) => (
            <article key={n._id} className={`notification-item ${n.isRead ? 'read' : ''}`}>
              <div>
                <strong>{n.title}</strong>
                <p>{n.message}</p>
                <span className="muted">{new Date(n.createdAt).toLocaleString()}</span>
              </div>
              {!n.isRead && (
                <button type="button" className="btn btn-sm btn-outline" onClick={() => markRead(n._id)}>
                  Mark read
                </button>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
