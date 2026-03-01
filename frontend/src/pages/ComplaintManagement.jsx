import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, Clock } from 'lucide-react';

const API = 'http://localhost:5000/api';

const ComplaintManagement = () => {
    const { user } = useAuth();
    const [complaints, setComplaints] = useState([]);
    const [filter, setFilter] = useState('All');
    const [loading, setLoading] = useState(true);

    const headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user?.token}`,
    };

    useEffect(() => { fetchComplaints(); }, []);

    const fetchComplaints = async () => {
        try {
            const res = await fetch(`${API}/complaints`, { headers });
            const data = await res.json();
            setComplaints(data.reverse());
        } catch { console.error('Failed to load complaints'); }
        finally { setLoading(false); }
    };

    const handleStatusUpdate = async (id, newStatus, resolution = '') => {
        await fetch(`${API}/complaints/${id}`, {
            method: 'PUT', headers,
            body: JSON.stringify({ status: newStatus, resolution: resolution || 'Resolved by Admin' }),
        });
        fetchComplaints();
    };

    const getFilteredComplaints = () => {
        if (filter === 'All') return complaints;
        return complaints.filter(c => c.status === filter);
    };

    if (loading) return <div className="container" style={{ marginTop: '2rem', textAlign: 'center' }}>Loading...</div>;

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <h2 className="page-title" style={{ color: 'var(--secondary-color)' }}>Complaint Management</h2>

            <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
                {['All', 'Pending', 'Resolved'].map(status => (
                    <button
                        key={status}
                        className={`btn ${filter === status ? 'btn-primary' : 'btn-outline'}`}
                        onClick={() => setFilter(status)}
                    >
                        {status}
                    </button>
                ))}
            </div>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
                {getFilteredComplaints().length === 0 ? (
                    <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
                        <p style={{ color: 'var(--text-secondary)' }}>No complaints found.</p>
                    </div>
                ) : (
                    getFilteredComplaints().map(complaint => (
                        <div key={complaint._id} className="card" style={{ borderLeft: `4px solid ${complaint.status === 'Resolved' ? 'var(--success-color)' : 'var(--warning-color)'}` }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                <div>
                                    <h3 style={{ marginBottom: '0.5rem' }}>{complaint.subject}</h3>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                        <span>User: {complaint.user?.name || 'Unknown'} ({complaint.user?.email || ''})</span> • <span>Date: {complaint.date}</span>
                                    </div>
                                </div>
                                <span className="status-badge" style={{
                                    backgroundColor: complaint.status === 'Resolved' ? 'var(--success-color)' : 'var(--warning-color)',
                                    color: 'white',
                                    display: 'flex', alignItems: 'center', gap: '0.5rem'
                                }}>
                                    {complaint.status === 'Resolved' ? <CheckCircle size={14} /> : <Clock size={14} />}
                                    {complaint.status}
                                </span>
                            </div>

                            <div style={{ backgroundColor: 'var(--background-color)', padding: '1rem', borderRadius: '4px', marginBottom: '1rem' }}>
                                {complaint.description}
                            </div>

                            {complaint.status === 'Pending' && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                                    <input
                                        type="text"
                                        className="input-field"
                                        placeholder="Enter resolution note..."
                                        id={`res-${complaint._id}`}
                                        style={{ flex: 1 }}
                                    />
                                    <button
                                        className="btn"
                                        style={{ backgroundColor: 'var(--success-color)', color: 'white' }}
                                        onClick={() => {
                                            const note = document.getElementById(`res-${complaint._id}`).value;
                                            handleStatusUpdate(complaint._id, 'Resolved', note);
                                        }}
                                    >
                                        Mark Resolved
                                    </button>
                                </div>
                            )}

                            {complaint.status === 'Resolved' && complaint.resolution && (
                                <div style={{ fontSize: '0.9rem', color: 'var(--success-color)' }}>
                                    <strong>Resolution:</strong> {complaint.resolution}
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ComplaintManagement;
