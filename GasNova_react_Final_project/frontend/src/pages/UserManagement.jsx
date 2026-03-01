import { useState, useEffect } from 'react';
import { Trash2, User, Mail, Phone } from 'lucide-react';

const UserManagement = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
        setUsers(storedUsers);
    }, []);

    const handleDelete = (email) => {
        if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
            const updatedUsers = users.filter(u => u.email !== email);
            setUsers(updatedUsers);
            localStorage.setItem('users', JSON.stringify(updatedUsers));
        }
    };

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <h2 className="page-title" style={{ color: 'var(--secondary-color)' }}>User Management</h2>

            {users.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
                    <p>No registered users found.</p>
                </div>
            ) : (
                <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                            <thead>
                                <tr style={{ backgroundColor: 'var(--background-color)', borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                                    <th style={{ padding: '1rem' }}>Name</th>
                                    <th style={{ padding: '1rem' }}>Email</th>
                                    <th style={{ padding: '1rem' }}>Phone</th>
                                    <th style={{ padding: '1rem' }}>Consumer No.</th>
                                    <th style={{ padding: '1rem' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(user => (
                                    <tr key={user.email} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                        <td style={{ padding: '1rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', fontWeight: 500 }}>
                                                <User size={16} style={{ marginRight: '0.5rem', color: 'var(--text-secondary)' }} />
                                                {user.name}
                                            </div>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                                <Mail size={16} style={{ marginRight: '0.5rem', color: 'var(--text-secondary)' }} />
                                                {user.email}
                                            </div>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            {user.phone ? (
                                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                                    <Phone size={16} style={{ marginRight: '0.5rem', color: 'var(--text-secondary)' }} />
                                                    {user.phone}
                                                </div>
                                            ) : <span style={{ color: 'var(--text-secondary)' }}>-</span>}
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            {user.consumerNumber || <span style={{ color: 'var(--text-secondary)' }}>Not Linked</span>}
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <button
                                                className="btn btn-outline"
                                                style={{ color: 'var(--danger-color)', borderColor: 'var(--danger-color)', padding: '0.5rem' }}
                                                onClick={() => handleDelete(user.email)}
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserManagement;
