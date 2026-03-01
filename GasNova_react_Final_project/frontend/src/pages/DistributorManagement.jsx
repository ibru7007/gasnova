import { useState, useEffect } from 'react';
import { MapPin, Phone, Trash2, Edit2, Save, X } from 'lucide-react';

const DistributorManagement = () => {
    const [distributors, setDistributors] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ id: '', name: '', area: '', contact: '', address: '' });

    useEffect(() => {
        const storedDistributors = JSON.parse(localStorage.getItem('distributors') || '[]');
        setDistributors(storedDistributors);
    }, []);

    const handleEdit = (dist) => {
        setFormData(dist);
        setIsEditing(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this distributor?')) {
            const updated = distributors.filter(d => d.id !== id);
            setDistributors(updated);
            localStorage.setItem('distributors', JSON.stringify(updated));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        let updated = [...distributors];

        if (formData.id && distributors.some(d => d.id === formData.id)) {
            updated = updated.map(d => d.id === formData.id ? formData : d);
        } else {
            const newDist = { ...formData, id: Date.now() };
            updated.push(newDist);
        }

        setDistributors(updated);
        localStorage.setItem('distributors', JSON.stringify(updated));
        resetForm();
    };

    const resetForm = () => {
        setFormData({ id: '', name: '', area: '', contact: '', address: '' });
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
                        <div key={dist.id} className="card">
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
                                <button className="btn btn-outline" style={{ padding: '0.5rem', color: 'var(--danger-color)', borderColor: 'var(--danger-color)' }} onClick={() => handleDelete(dist.id)}>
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
