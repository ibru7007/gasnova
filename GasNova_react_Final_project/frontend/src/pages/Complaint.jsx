import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Send } from 'lucide-react';

const Complaint = () => {
    const { user } = useAuth();
    const [complaints, setComplaints] = useState([]);
    const [formData, setFormData] = useState({ subject: '', description: '' });
    const [success, setSuccess] = useState('');

    useEffect(() => {
        if (user) {
            const allComplaints = JSON.parse(localStorage.getItem('complaints') || '[]');
            const userComplaints = allComplaints.filter(c => c.userId === user.email).reverse();
            setComplaints(userComplaints);
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newComplaint = {
            id: 'C' + Date.now().toString().slice(-6),
            userId: user.email,
            userName: user.name,
            ...formData,
            status: 'Pending',
            date: new Date().toLocaleDateString()
        };

        const allComplaints = JSON.parse(localStorage.getItem('complaints') || '[]');
        allComplaints.push(newComplaint);
        localStorage.setItem('complaints', JSON.stringify(allComplaints));

        setComplaints([newComplaint, ...complaints]);
        setFormData({ subject: '', description: '' });
        setSuccess('Complaint registered successfully.');
        setTimeout(() => setSuccess(''), 3000);
    };

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <h2 className="page-title">Complaint Registration</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
                <div className="card">
                    <h3 style={{ marginBottom: '1rem' }}>Submit a Complaint</h3>
                    {success && (
                        <div style={{ color: 'var(--success-color)', marginBottom: '1rem', padding: '0.5rem', backgroundColor: '#d4edda', borderRadius: '4px' }}>
                            {success}
                        </div>
                    )}
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label className="input-label">Subject</label>
                            <select name="subject" className="input-field" value={formData.subject} onChange={handleChange} required>
                                <option value="">Select Subject</option>
                                <option value="Delivery Delay">Delivery Delay</option>
                                <option value="Overcharging">Overcharging</option>
                                <option value="Cylinder Quality">Cylinder Quality</option>
                                <option value="Staff Behavior">Staff Behavior</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div className="input-group">
                            <label className="input-label">Description</label>
                            <textarea
                                name="description"
                                className="input-field"
                                rows="4"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe your issue detailedly..."
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">
                            <Send size={18} /> Submit Complaint
                        </button>
                    </form>
                </div>

                <div>
                    <h3 style={{ marginBottom: '1rem' }}>My Complaints</h3>
                    {complaints.length === 0 ? (
                        <p style={{ color: 'var(--text-secondary)' }}>No previous complaints.</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {complaints.map(complaint => (
                                <div key={complaint.id} className="card">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span style={{ fontWeight: 'bold' }}>{complaint.subject}</span>
                                        <span className="status-badge" style={{
                                            backgroundColor: complaint.status === 'Resolved' ? 'var(--success-color)' : 'var(--warning-color)',
                                            color: 'white'
                                        }}>
                                            {complaint.status}
                                        </span>
                                    </div>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{complaint.date} | ID: {complaint.id}</p>
                                    <p>{complaint.description}</p>
                                    {complaint.resolution && (
                                        <div style={{ marginTop: '0.5rem', padding: '0.5rem', backgroundColor: '#f8f9fa', borderRadius: '4px', fontSize: '0.9rem' }}>
                                            <strong>Admin Response:</strong> {complaint.resolution}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Complaint;
