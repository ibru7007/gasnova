import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Truck, Clock, BookOpen, AlertCircle, MapPin, User, Flame } from 'lucide-react';

const services = [
    { name: 'Book Cylinder', desc: 'Schedule a new LPG delivery', icon: Truck, path: '/book-cylinder', color: '#ff6b2b', glow: 'rgba(255,107,43,0.3)' },
    { name: 'Booking History', desc: 'View past orders & payment records', icon: Clock, path: '/history', color: '#4ade80', glow: 'rgba(74,222,128,0.2)' },
    { name: 'Track Booking', desc: 'Check status of your active booking', icon: BookOpen, path: '/track-booking', color: '#60a5fa', glow: 'rgba(96,165,250,0.2)' },
    { name: 'Register Complaint', desc: 'Report issues with service or delivery', icon: AlertCircle, path: '/complaint', color: '#f87171', glow: 'rgba(248,113,113,0.2)' },
    { name: 'Distributor Locator', desc: 'Find your nearest LPG distributor', icon: MapPin, path: '/distributors', color: '#c084fc', glow: 'rgba(192,132,252,0.2)' },
    { name: 'My Profile', desc: 'Manage account & consumer details', icon: User, path: '/profile', color: '#94a3b8', glow: 'rgba(148,163,184,0.2)' },
];

const UserDashboard = () => {
    const { user } = useAuth();

    return (
        <div style={{ minHeight: 'calc(100vh - 64px)' }}>
            {/* Hero */}
            <div className="hero">
                <div className="container">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                        <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>Home</span>
                        <span style={{ color: 'rgba(255,255,255,0.2)' }}>›</span>
                        <span style={{ fontSize: '0.78rem', color: '#ff6b2b', fontWeight: 500 }}>Dashboard</span>
                    </div>
                    <h1 className="hero-title">
                        Welcome back, <span style={{ color: '#ff6b2b' }}>{user?.name || 'User'}</span>!&nbsp;
                        <Flame size={28} color="#ff6b2b" fill="#ff6b2b" style={{ verticalAlign: 'middle' }} />
                    </h1>
                    <p className="hero-subtitle">
                        Manage your LPG cylinder bookings, track deliveries, and access all GasNova services right from here.
                    </p>
                    <Link to="/book-cylinder" className="btn btn-primary btn-lg">
                        🔥 BOOK NOW
                    </Link>
                </div>
            </div>

            {/* Services */}
            <div className="container" style={{ padding: '2rem 1.5rem 3rem' }}>
                <div className="section-card">
                    <h2>Quick Services</h2>
                    <div className="grid-3">
                        {services.map((s, i) => {
                            const Icon = s.icon;
                            return (
                                <Link to={s.path} key={i} style={{ textDecoration: 'none' }}>
                                    <div className="feature-card">
                                        <div style={{
                                            width: 42, height: 42, borderRadius: 10,
                                            background: s.color + '1a',
                                            border: `1px solid ${s.color}40`,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            marginBottom: '0.85rem',
                                            boxShadow: `0 0 12px ${s.glow}`
                                        }}>
                                            <Icon size={20} color={s.color} />
                                        </div>
                                        <h3>{s.name}</h3>
                                        <p>{s.desc}</p>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;
