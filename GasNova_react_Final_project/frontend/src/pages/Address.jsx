import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { MapPin, Plus, Trash2, Edit2 } from 'lucide-react';

const Address = () => {
    const { user, updateUserProfile } = useAuth();
    const [addresses, setAddresses] = useState([]);
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        street: '',
        city: '',
        state: '',
        zip: '',
        isDefault: false
    });

    useEffect(() => {
        if (user && user.addresses) {
            setAddresses(user.addresses);
        }
    }, [user]);

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    const resetForm = () => {
        setFormData({ street: '', city: '', state: '', zip: '', isDefault: false });
        setIsAdding(false);
        setEditingId(null);
    };

    const handleSave = (e) => {
        e.preventDefault();
        let newAddresses = [...addresses];

        if (editingId) {
            newAddresses = newAddresses.map(addr =>
                addr.id === editingId ? { ...formData, id: editingId } : addr
            );
        } else {
            const newAddress = { ...formData, id: Date.now().toString() };
            newAddresses.push(newAddress);
        }

        if (formData.isDefault) {
            newAddresses = newAddresses.map(addr => ({
                ...addr,
                isDefault: addr.id === (editingId || newAddresses[newAddresses.length - 1].id)
            }));
        } else if (newAddresses.length === 1) {
            newAddresses[0].isDefault = true;
        }

        updateUserProfile({ addresses: newAddresses });
        setAddresses(newAddresses);
        resetForm();
    };

    const handleEdit = (addr) => {
        setFormData(addr);
        setEditingId(addr.id);
        setIsAdding(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this address?')) {
            const newAddresses = addresses.filter(addr => addr.id !== id);
            updateUserProfile({ addresses: newAddresses });
            setAddresses(newAddresses);
        }
    };

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 className="page-title" style={{ margin: 0, fontSize: '1.5rem' }}>
                    <MapPin style={{ marginRight: '0.5rem', marginBottom: '-2px' }} />
                    My Addresses
                </h2>
                {!isAdding && (
                    <button className="btn btn-primary" onClick={() => setIsAdding(true)}>
                        <Plus size={18} /> Add New Address
                    </button>
                )}
            </div>

            {isAdding && (
                <div className="card" style={{ marginBottom: '2rem' }}>
                    <h3 style={{ marginBottom: '1rem' }}>{editingId ? 'Edit Address' : 'Add New Address'}</h3>
                    <form onSubmit={handleSave}>
                        <div className="input-group">
                            <label className="input-label">Street Address</label>
                            <input type="text" name="street" className="input-field" value={formData.street} onChange={handleChange} required />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                            <div className="input-group">
                                <label className="input-label">City</label>
                                <input type="text" name="city" className="input-field" value={formData.city} onChange={handleChange} required />
                            </div>
                            <div className="input-group">
                                <label className="input-label">State</label>
                                <input type="text" name="state" className="input-field" value={formData.state} onChange={handleChange} required />
                            </div>
                            <div className="input-group">
                                <label className="input-label">ZIP Code</label>
                                <input type="text" name="zip" className="input-field" value={formData.zip} onChange={handleChange} required />
                            </div>
                        </div>
                        <div className="input-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <input type="checkbox" name="isDefault" id="isDefault" checked={formData.isDefault} onChange={handleChange} />
                            <label htmlFor="isDefault" style={{ cursor: 'pointer' }}>Set as default address</label>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button type="submit" className="btn btn-primary">Save Address</button>
                            <button type="button" className="btn btn-outline" onClick={resetForm}>Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {addresses.map(addr => (
                    <div key={addr.id} className="card" style={{ position: 'relative', border: addr.isDefault ? '2px solid var(--primary-color)' : '1px solid var(--border-color)' }}>
                        {addr.isDefault && (
                            <span className="status-badge" style={{
                                position: 'absolute',
                                top: '1rem',
                                right: '1rem',
                                backgroundColor: 'var(--primary-color)',
                                color: 'white',
                                fontSize: '0.75rem'
                            }}>
                                Default
                            </span>
                        )}
                        <h4 style={{ marginBottom: '0.5rem', fontWeight: 600 }}>{addr.city}, {addr.state}</h4>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>{addr.street}</p>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>ZIP: {addr.zip}</p>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="btn btn-outline" style={{ padding: '0.5rem' }} onClick={() => handleEdit(addr)}>
                                <Edit2 size={16} />
                            </button>
                            <button className="btn btn-outline" style={{ padding: '0.5rem', color: 'var(--danger-color)', borderColor: 'var(--danger-color)' }} onClick={() => handleDelete(addr.id)}>
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
                {addresses.length === 0 && !isAdding && (
                    <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>No addresses found. Add one to book cylinders.</p>
                )}
            </div>
        </div>
    );
};

export default Address;
