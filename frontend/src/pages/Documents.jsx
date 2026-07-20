import { useEffect, useState } from 'react';
import api from '../api/client';

export default function Documents() {
  const [documents, setDocuments] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', file: null });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const load = () => {
    api.get('/documents/my').then(({ data }) => setDocuments(data));
  };

  useEffect(load, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.file) {
      setError('Please select a file');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    const data = new FormData();
    data.append('title', form.title);
    data.append('description', form.description);
    data.append('file', form.file);

    try {
      await api.post('/documents', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessage('Document uploaded successfully');
      setForm({ title: '', description: '', file: null });
      e.target.reset();
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    await api.delete(`/documents/${id}`);
    load();
  };

  const handleDownload = async (doc) => {
    const response = await api.get(`/documents/${doc._id}/download`, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', doc.originalName);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="container page">
      <div className="page-header">
        <h1>Medical Documents</h1>
        <p className="muted">Securely upload and manage your health records</p>
      </div>

      <div className="detail-grid">
        <section className="detail-card">
          <h2>Upload Document</h2>
          {message && <div className="alert alert-success">{message}</div>}
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleSubmit} className="form">
            <label>
              Title
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </label>
            <label>
              Description
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </label>
            <label>
              File (PDF, JPG, PNG, DOC — max 5MB)
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx"
                onChange={(e) => setForm({ ...form, file: e.target.files[0] })}
                required
              />
            </label>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Uploading...' : 'Upload'}
            </button>
          </form>
        </section>

        <section className="detail-card">
          <h2>Your Files</h2>
          {documents.length === 0 ? (
            <p className="muted">No documents uploaded yet.</p>
          ) : (
            <ul className="doc-list">
              {documents.map((doc) => (
                <li key={doc._id} className="doc-item">
                  <div>
                    <strong>{doc.title}</strong>
                    <p className="muted">{doc.originalName} · {(doc.fileSize / 1024).toFixed(1)} KB</p>
                  </div>
                  <div className="actions-cell">
                    <button type="button" className="btn btn-sm btn-outline" onClick={() => handleDownload(doc)}>
                      Download
                    </button>
                    <button type="button" className="btn btn-sm btn-danger" onClick={() => handleDelete(doc._id)}>
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
