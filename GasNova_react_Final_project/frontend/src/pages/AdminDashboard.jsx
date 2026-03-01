import { Link } from 'react-router-dom';
import { Users, Package, Map, AlertTriangle } from 'lucide-react';

const AdminDashboard = () => {
    const managementModules = [
        { name: 'User Management', icon: <Users size={32} />, path: '/admin/users', color: '#0056b3' },
        { name: 'Product Management', icon: <Package size={32} />, path: '/admin/products', color: '#28a745' },
        { name: 'Distributor Management', icon: <Map size={32} />, path: '/admin/distributors', color: '#fd7e14' },
        { name: 'Complaint Management', icon: <AlertTriangle size={32} />, path: '/admin/complaints', color: '#dc3545' },
    ];

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <h1 className="page-title" style={{ color: 'var(--secondary-color)' }}>Admin Dashboard</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                {managementModules.map((module, index) => (
                    <Link key={index} to={module.path} style={{ textDecoration: 'none' }}>
                        <div className="card" style={{
                            textAlign: 'center',
                            transition: 'transform 0.2s',
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            borderTop: `4px solid ${module.color}`
                        }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{
                                color: module.color,
                                backgroundColor: `${module.color}15`,
                                padding: '1.5rem',
                                borderRadius: '50%',
                                marginBottom: '1rem',
                                display: 'inline-flex'
                            }}>
                                {module.icon}
                            </div>
                            <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{module.name}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Manage system records</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default AdminDashboard;
