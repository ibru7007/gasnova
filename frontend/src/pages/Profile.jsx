import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Save } from 'lucide-react';

const Profile = () => {
    const { user, updateUserProfile } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        consumerNumber: ''
    });
    const [isEditing, setIsEditing] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                phone: user.phone || '',
                consumerNumber: user.consumerNumber || ''
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        updateUserProfile(formData);
        setIsEditing(false);
        setMessage({ type: 'success', text: 'Profile updated successfully!' });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    };

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 className="page-title" style={{ margin: 0, fontSize: '1.5rem' }}>
                        <User style={{ marginRight: '0.5rem', marginBottom: '-2px' }} />
                        My Profile
                    </h2>
                    <button
                        className={`btn ${isEditing ? 'btn-outline' : 'btn-primary'}`}
                        onClick={() => isEditing ? setIsEditing(false) : setIsEditing(true)}
                    >
                        {isEditing ? 'Cancel' : 'Edit Profile'}
                    </button>
                </div>

                {message.text && (
                    <div style={{
                        padding: '1rem',
                        borderRadius: 'var(--radius-md)',
                        marginBottom: '1rem',
                        backgroundColor: message.type === 'success' ? '#d4edda' : '#f8d7da',
                        color: message.type === 'success' ? '#155724' : '#721c24'
                    }}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            className="input-field"
                            value={formData.name}
                            onChange={handleChange}
                            disabled={!isEditing}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            className="input-field"
                            value={formData.email}
                            disabled={true}
                            style={{ backgroundColor: 'var(--background-color)' }}
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Phone Number</label>
                        <input
                            type="tel"
                            name="phone"
                            className="input-field"
                            value={formData.phone}
                            onChange={handleChange}
                            disabled={!isEditing}
                            placeholder="Enter phone number"
                        />
                    </div>

                    <div style={{ borderTop: '1px solid var(--border-color)', margin: '1.5rem 0', paddingTop: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            Link LPG Connection
                        </h3>
                        <div className="input-group">
                            <label className="input-label">LPG Consumer Number</label>
                            <input
                                type="text"
                                name="consumerNumber"
                                className="input-field"
                                value={formData.consumerNumber}
                                onChange={handleChange}
                                disabled={!isEditing}
                                placeholder="16-digit Consumer Number"
                            />
                            <small style={{ color: 'var(--text-secondary)', marginTop: '0.25rem', display: 'block' }}>
                                Enter your 16-digit LPG consumer number to link your account.
                            </small>
                        </div>
                    </div>

                    {isEditing && (
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                            <Save size={18} />
                            Save Changes
                        </button>
                    )}
                </form>
            </div>
        </div>
    );
};

export default Profile;
