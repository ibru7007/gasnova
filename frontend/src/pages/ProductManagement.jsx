import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Trash2, Edit2, Save, X } from 'lucide-react';

const API = 'http://localhost:5000/api';

const ProductManagement = () => {
    const { user } = useAuth();
    const [products, setProducts] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);
    const [formData, setFormData] = useState({ name: '', price: '', weight: '' });

    const headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user?.token}`,
    };

    useEffect(() => { fetchProducts(); }, []);

    const fetchProducts = async () => {
        try {
            const res = await fetch(`${API}/products`);
            const data = await res.json();
            setProducts(data);
        } catch {
            console.error('Failed to load products');
        }
    };

    const handleEdit = (product) => {
        setFormData({ name: product.name, price: product.price, weight: product.weight });
        setEditId(product._id);
        setIsEditing(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this product?')) {
            try {
                await fetch(`${API}/products/${id}`, { method: 'DELETE', headers });
                fetchProducts();
            } catch {
                alert('Failed to delete product');
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing && editId) {
                await fetch(`${API}/products/${editId}`, {
                    method: 'PUT', headers, body: JSON.stringify(formData),
                });
            } else {
                await fetch(`${API}/products`, {
                    method: 'POST', headers, body: JSON.stringify(formData),
                });
            }
            fetchProducts();
            resetForm();
        } catch {
            alert('Failed to save product');
        }
    };

    const resetForm = () => {
        setFormData({ name: '', price: '', weight: '' });
        setEditId(null);
        setIsEditing(false);
    };

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <h2 className="page-title" style={{ color: 'var(--secondary-color)' }}>Product Management</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                <div className="card" style={{ height: 'fit-content' }}>
                    <h3 style={{ marginBottom: '1rem' }}>{isEditing ? 'Edit Product' : 'Add New Product'}</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label className="input-label">Product Name</label>
                            <input
                                type="text"
                                className="input-field"
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Price (₹)</label>
                            <input
                                type="number"
                                className="input-field"
                                value={formData.price}
                                onChange={e => setFormData({ ...formData, price: e.target.value })}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Weight</label>
                            <input
                                type="text"
                                className="input-field"
                                value={formData.weight}
                                onChange={e => setFormData({ ...formData, weight: e.target.value })}
                                required
                            />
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

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
                    {products.map(product => (
                        <div key={product._id} className="card" style={{ position: 'relative' }}>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{product.name}</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{product.weight}</p>
                            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)', marginBottom: '1rem' }}>₹{product.price}</p>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => handleEdit(product)}>
                                    <Edit2 size={16} /> Edit
                                </button>
                                <button className="btn btn-outline" style={{ color: 'var(--danger-color)', borderColor: 'var(--danger-color)' }} onClick={() => handleDelete(product._id)}>
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                    {products.length === 0 && (
                        <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>No products found. Add your first product.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductManagement;
