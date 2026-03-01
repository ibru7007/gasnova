import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Truck, BookOpen, Clock, AlertCircle, FileText, MapPin } from 'lucide-react';

const UserDashboard = () => {
    const { user } = useAuth();

    const services = [
        { name: 'Book Cylinder', icon: <Truck size={32} />, path: '/book-cylinder', color: 'var(--primary-color)' },
        { name: 'Booking History', icon: <Clock size={32} />, path: '/history', color: '#28a745' },
        { name: 'Track Booking', icon: <BookOpen size={32} />, path: '/track-booking', color: '#17a2b8' },
        { name: 'Register Complaint', icon: <AlertCircle size={32} />, path: '/complaint', color: '#dc3545' },
        { name: 'My Addresses', icon: <MapPin size={32} />, path: '/addresses', color: '#6f42c1' },
        { name: 'My Profile', icon: <FileText size={32} />, path: '/profile', color: '#6c757d' },
        { name: 'Distributor Locator', icon: <MapPin size={32} />, path: '/distributors', color: '#fd7e14' },
    ];

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <h1 className="page-title">Welcome, {user?.name || 'User'}!</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                {services.map((service, index) => (
                    <Link key={index} to={service.path} style={{ textDecoration: 'none' }}>
                        <div className="card" style={{
                            textAlign: 'center',
                            transition: 'transform 0.2s',
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            cursor: 'pointer'
                        }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{
                                color: service.color,
                                backgroundColor: `${service.color}15`,
                                padding: '1.5rem',
                                borderRadius: '50%',
                                marginBottom: '1rem',
                                display: 'inline-flex'
                            }}>
                                {service.icon}
                            </div>
                            <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{service.name}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Click to access</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default UserDashboard;
