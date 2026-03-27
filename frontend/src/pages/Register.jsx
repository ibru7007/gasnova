import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Flame } from 'lucide-react';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', username: '', email: '', password: '', confirmPassword: '' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (formData.password.length < 8) {
            setError('Password must be at least 8 characters');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            const response = await fetch('http://localhost:5000/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.name,
                    username: formData.username,
                    email: formData.email,
                    password: formData.password,
                }),
            });
            const data = await response.json();
            if (!response.ok) { setError(data.message || 'Registration failed'); return; }
            setSuccess('Account created! Redirecting to login...');
            setTimeout(() => navigate('/login'), 1500);
        } catch {
            setError('Server error. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-logo"><Flame size={36} color="#ff6b2b" fill="#ff6b2b" /></div>
                <h1 className="auth-title">Create Account</h1>
                <p className="auth-subtitle">Join GasNova for seamless LPG service</p>

                {error && <div className="alert alert-danger">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label">Full Name</label>
                        <input type="text" name="name" className="input-field" placeholder="John Doe"
                            value={formData.name} onChange={handleChange} required />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Username</label>
                        <input type="text" name="username" className="input-field" placeholder="john_doe"
                            value={formData.username} onChange={handleChange} required
                            pattern="[a-zA-Z0-9_]+" title="Only letters, numbers and underscores"
                            autoComplete="username" />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Email Address</label>
                        <input type="email" name="email" className="input-field" placeholder="you@example.com"
                            value={formData.email} onChange={handleChange} required />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Password</label>
                        <input type="password" name="password" className="input-field" placeholder="Min. 8 characters"
                            value={formData.password} onChange={handleChange} required minLength={8} />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Confirm Password</label>
                        <input type="password" name="confirmPassword" className="input-field" placeholder="Repeat your password"
                            value={formData.confirmPassword} onChange={handleChange} required />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={loading}>
                        {loading ? 'Creating account...' : 'Create Account'}
                    </button>
                </form>

                <hr className="auth-divider" />
                <p className="auth-footer">
                    Already have an account? <Link to="/login">Sign in</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
