import { useState, useEffect } from 'react';
import { Trash2, Edit2, Save, X } from 'lucide-react';

const ProductManagement = () => {
    const [products, setProducts] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ id: '', name: '', price: '', weight: '' });

    useEffect(() => {
        const storedProducts = JSON.parse(localStorage.getItem('products') || '[]');
        if (storedProducts.length === 0) {
            const defaultProducts = [
                { id: 'p1', name: '14.2 kg Domestic Cylinder', price: 900, weight: '14.2 kg' },
                { id: 'p2', name: '5 kg Domestic Cylinder', price: 350, weight: '5 kg' },
                { id: 'p3', name: '19 kg Commercial Cylinder', price: 1800, weight: '19 kg' },
            ];
            localStorage.setItem('products', JSON.stringify(defaultProducts));
            setProducts(defaultProducts);
        } else {
            setProducts(storedProducts);
        }
    }, []);

    const handleEdit = (product) => {
        setFormData(product);
        setIsEditing(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this product?')) {
            const updatedProducts = products.filter(p => p.id !== id);
            setProducts(updatedProducts);
            localStorage.setItem('products', JSON.stringify(updatedProducts));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        let updatedProducts = [...products];

        if (formData.id && products.some(p => p.id === formData.id)) {
            updatedProducts = updatedProducts.map(p => p.id === formData.id ? formData : p);
        } else {
            const newProduct = { ...formData, id: 'p' + Date.now() };
            updatedProducts.push(newProduct);
        }

        setProducts(updatedProducts);
        localStorage.setItem('products', JSON.stringify(updatedProducts));
        resetForm();
    };

    const resetForm = () => {
        setFormData({ id: '', name: '', price: '', weight: '' });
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
                        <div key={product.id} className="card" style={{ position: 'relative' }}>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{product.name}</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{product.weight}</p>
                            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)', marginBottom: '1rem' }}>₹{product.price}</p>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => handleEdit(product)}>
                                    <Edit2 size={16} /> Edit
                                </button>
                                <button className="btn btn-outline" style={{ color: 'var(--danger-color)', borderColor: 'var(--danger-color)' }} onClick={() => handleDelete(product.id)}>
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductManagement;
