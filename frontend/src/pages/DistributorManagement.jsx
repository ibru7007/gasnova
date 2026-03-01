import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { MapPin, Phone, Trash2, Edit2, Save, X } from 'lucide-react';

const API = 'http://localhost:5000/api';

const DistributorManagement = () => {
    const { user } = useAuth();
    const [distributors, setDistributors] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ name: '', area: '', contact: '', address: '' });
    const [editId, setEditId] = useState(null);

    const headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user?.token}`,
    };

    useEffect(() => { fetchDistributors(); }, []);

    const fetchDistributors = async () => {
        try {
            const res = await fetch(`${API}/distributors`);
            setDistributors(await res.json());
        } catch { console.error('Failed to load distributors'); }
    };

    const handleEdit = (dist) => {
        setFormData({ name: dist.name, area: dist.area, contact: dist.contact, address: dist.address });
        setEditId(dist._id);
        setIsEditing(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this distributor?')) {
            await fetch(`${API}/distributors/${id}`, { method: 'DELETE', headers });
            fetchDistributors();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isEditing && editId) {
            await fetch(`${API}/distributors/${editId}`, {
                method: 'PUT', headers, body: JSON.stringify(formData),
            });
        } else {
            await fetch(`${API}/distributors`, {
                method: 'POST', headers, body: JSON.stringify(formData),
            });
        }
        fetchDistributors();
        resetForm();
    };

    const resetForm = () => {
        setFormData({ name: '', area: '', contact: '', address: '' });
        setEditId(null);
        setIsEditing(false);
    };

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <h2 className="page-title" style={{ color: 'var(--secondary-color)' }}>Distributor Management</h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '2rem', alignItems: 'start' }}>
                <div className="card">
                    <h3 style={{ marginBottom: '1rem' }}>{isEditing ? 'Edit Distributor' : 'Add Distributor'}</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label className="input-label">Distributor Name</label>
                            <input type="text" className="input-field" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Area</label>
                            <input type="text" className="input-field" value={formData.area} onChange={e => setFormData({ ...formData, area: e.target.value })} required />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Contact Number</label>
                            <input type="tel" className="input-field" value={formData.contact} onChange={e => setFormData({ ...formData, contact: e.target.value })} required />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Address</label>
                            <textarea className="input-field" value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} required />
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button type="submit" className="btn" style={{ backgroundColor: 'var(--success-color)', color: 'white', flex: 1 }}>
                                <Save size={18} /> {isEditing ? 'Update' : 'Add'}
                            </button>
                            {isEditing && (
                                <button type="button" className="btn btn-outline" onClick={resetForm}>
                                    <X size={18} /> Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {distributors.map(dist => (
                        <div key={dist._id} className="card">
                            <h3 style={{ marginBottom: '0.5rem', color: 'var(--primary-color)' }}>{dist.name}</h3>
                            <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                                <MapPin size={16} style={{ marginRight: '0.5rem' }} />
                                {dist.area}
                            </div>
                            <p style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>{dist.address}</p>
                            <div style={{ display: 'flex', alignItems: 'center', fontWeight: 'bold', marginBottom: '1rem' }}>
                                <Phone size={16} style={{ marginRight: '0.5rem' }} />
                                {dist.contact}
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button className="btn btn-outline" style={{ flex: 1, padding: '0.5rem' }} onClick={() => handleEdit(dist)}>
                                    <Edit2 size={16} /> Edit
                                </button>
                                <button className="btn btn-outline" style={{ padding: '0.5rem', color: 'var(--danger-color)', borderColor: 'var(--danger-color)' }} onClick={() => handleDelete(dist._id)}>
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                    {distributors.length === 0 && (
                        <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>No distributors found.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DistributorManagement;
