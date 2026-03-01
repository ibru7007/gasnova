import { Link } from 'react-router-dom';
import { Users, Package, Map, AlertTriangle, ShieldCheck } from 'lucide-react';

const modules = [
    { name: 'User Management', desc: 'View, manage and control user accounts', icon: Users, path: '/admin/users', color: '#60a5fa', glow: 'rgba(96,165,250,0.25)' },
    { name: 'Product Management', desc: 'Add, update and manage LPG product catalog', icon: Package, path: '/admin/products', color: '#4ade80', glow: 'rgba(74,222,128,0.25)' },
    { name: 'Distributor Management', desc: 'Manage distributor network and locations', icon: Map, path: '/admin/distributors', color: '#ff6b2b', glow: 'rgba(255,107,43,0.25)' },
    { name: 'Complaint Management', desc: 'Review and resolve customer complaints', icon: AlertTriangle, path: '/admin/complaints', color: '#f87171', glow: 'rgba(248,113,113,0.25)' },
];

const AdminDashboard = () => (
    <div style={{ minHeight: 'calc(100vh - 64px)' }}>
        {/* Hero */}
        <div className="hero">
            <div className="container">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>Home</span>
                    <span style={{ color: 'rgba(255,255,255,0.2)' }}>›</span>
                    <span style={{ fontSize: '0.78rem', color: '#ff6b2b', fontWeight: 500 }}>Admin Dashboard</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.75rem' }}>
                    <div style={{ width: 44, height: 44, borderRadius: 10, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 18px rgba(255,107,43,0.2)' }}>
                        <ShieldCheck size={24} color="#ff6b2b" />
                    </div>
                    <h1 className="hero-title" style={{ margin: 0 }}>Admin Control Panel</h1>
                </div>
                <p className="hero-subtitle">
                    Manage all aspects of the GasNova platform — users, products, distributors, and complaints — from one central dashboard.
                </p>
            </div>
        </div>

        {/* Modules */}
        <div className="container" style={{ padding: '2rem 1.5rem 3rem' }}>
            <div className="section-card">
                <h2>Management Modules</h2>
                <div className="grid-2">
                    {modules.map((m, i) => {
                        const Icon = m.icon;
                        return (
                            <Link to={m.path} key={i} style={{ textDecoration: 'none' }}>
                                <div className="feature-card" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                    <div style={{
                                        width: 46, height: 46, borderRadius: 10, flexShrink: 0,
                                        background: m.color + '18',
                                        border: `1px solid ${m.color}40`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        boxShadow: `0 0 14px ${m.glow}`
                                    }}>
                                        <Icon size={22} color={m.color} />
                                    </div>
                                    <div>
                                        <h3 style={{ marginBottom: 5 }}>{m.name}</h3>
                                        <p>{m.desc}</p>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    </div>
);

export default AdminDashboard;
