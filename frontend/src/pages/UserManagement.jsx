import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Trash2, User, Mail } from 'lucide-react';

const API = 'http://localhost:5000/api';

const UserManagement = () => {
    const { user } = useAuth();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user?.token}`,
    };

    useEffect(() => { fetchUsers(); }, []);

    const fetchUsers = async () => {
        try {
            const res = await fetch(`${API}/users`, { headers });
            if (res.ok) {
                const data = await res.json();
                setUsers(data.filter(u => u.role !== 'admin'));
            }
        } catch { console.error('Failed to load users'); }
        finally { setLoading(false); }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
            const res = await fetch(`${API}/users/${id}`, { method: 'DELETE', headers });
            if (res.ok) fetchUsers();
        }
    };

    if (loading) return <div className="container" style={{ marginTop: '2rem', textAlign: 'center' }}>Loading...</div>;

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
                                    <th style={{ padding: '1rem' }}>Username</th>
                                    <th style={{ padding: '1rem' }}>Email</th>
                                    <th style={{ padding: '1rem' }}>Role</th>
                                    <th style={{ padding: '1rem' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(u => (
                                    <tr key={u._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                        <td style={{ padding: '1rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', fontWeight: 500 }}>
                                                <User size={16} style={{ marginRight: '0.5rem', color: 'var(--text-secondary)' }} />
                                                {u.name}
                                            </div>
                                        </td>
                                        <td style={{ padding: '1rem' }}>{u.username}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                                <Mail size={16} style={{ marginRight: '0.5rem', color: 'var(--text-secondary)' }} />
                                                {u.email}
                                            </div>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <span className="status-badge" style={{ backgroundColor: 'var(--secondary-color)', color: 'white' }}>{u.role}</span>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <button
                                                className="btn btn-outline"
                                                style={{ color: 'var(--danger-color)', borderColor: 'var(--danger-color)', padding: '0.5rem' }}
                                                onClick={() => handleDelete(u._id)}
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
