import { useEffect, useState } from 'react';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';

const empty = { title: '', description: '', techStack: '' };

export default function Projects() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const load = () =>
    client.get('/projects').then((res) => setProjects(res.data)).catch((e) => setError(e.message));

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) await client.put(`/projects/${editingId}`, form);
      else await client.post('/projects', form);
      setForm(empty);
      setEditingId(null);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed');
    }
  };

  const edit = (p) => {
    setForm({ title: p.title, description: p.description, techStack: p.techStack });
    setEditingId(p._id);
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    await client.delete(`/projects/${id}`);
    load();
  };

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: '0 auto' }}>
      <h2>Projects</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {user && (
        <form onSubmit={submit} style={{ display: 'grid', gap: 8, marginBottom: 24, padding: 16, border: '1px solid #ddd', borderRadius: 8 }}>
          <h3 style={{ margin: 0 }}>{editingId ? 'Edit Project' : 'Add New Project'}</h3>
          <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required style={{ padding: 8 }} />
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required style={{ padding: 8 }} />
          <input placeholder="Tech Stack (e.g., React, Node)" value={form.techStack} onChange={(e) => setForm({ ...form, techStack: e.target.value })} style={{ padding: 8 }} />
          <button type="submit" style={{ padding: 10, background: '#1d4ed8', color: 'white', border: 'none', borderRadius: 5, cursor: 'pointer' }}>{editingId ? 'Update' : 'Create'}</button>
          {editingId && <button type="button" onClick={() => { setForm(empty); setEditingId(null); }} style={{ padding: 8 }}>Cancel</button>}
        </form>
      )}

      <div style={{ display: 'grid', gap: 12 }}>
        {projects.map((p) => (
          <div key={p._id} style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
            <h3 style={{ margin: '0 0 8px 0' }}>{p.title}</h3>
            <p style={{ margin: '0 0 10px 0' }}>{p.description}</p>
            {p.techStack && <small style={{ background: '#eee', padding: '4px 8px', borderRadius: 4 }}><strong>Tech:</strong> {p.techStack}</small>}
            
            {user && (
              <div style={{ marginTop: 12 }}>
                <button onClick={() => edit(p)} style={{ marginRight: 8, padding: '6px 12px', cursor: 'pointer' }}>Edit</button>
                <button onClick={() => remove(p._id)} style={{ padding: '6px 12px', color: 'white', background: '#dc2626', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Delete</button>
              </div>
            )}
          </div>
        ))}
        {projects.length === 0 && <p>No projects yet.</p>}
      </div>
    </div>
  );
}