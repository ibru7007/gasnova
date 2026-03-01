import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import { LogOut, User } from 'lucide-react';

const Navbar = () => {
    const { user, isAdmin, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar" style={{
            backgroundColor: 'var(--surface-color)',
            boxShadow: 'var(--shadow-md)',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                height: '4rem'
            }}>
                {/* Logo */}
                <Link to="/" style={{
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: 'var(--primary-color)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}>
                    🔥 GasNova
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    {/* Common Links */}
                    {/* <Link to="/" className="nav-link">Home</Link> */}

                    {/* User Links */}
                    {user && !isAdmin && (
                        <>
                            <Link to="/dashboard" className="btn btn-outline" style={{ border: 'none' }}>Dashboard</Link>
                            <Link to="/book-cylinder" className="btn btn-outline" style={{ border: 'none' }}>Book Now</Link>
                            <Link to="/profile" className="btn btn-outline" style={{ border: 'none' }}>
                                <User size={18} />
                                Profile
                            </Link>
                        </>
                    )}

                    {/* Admin Links */}
                    {isAdmin && (
                        <>
                            <Link to="/admin-dashboard" className="btn btn-outline" style={{ border: 'none' }}>Dashboard</Link>
                            <Link to="/admin/users" className="btn btn-outline" style={{ border: 'none' }}>Users</Link>
                            <Link to="/admin/complaints" className="btn btn-outline" style={{ border: 'none' }}>Complaints</Link>
                        </>
                    )}

                    {/* Auth Buttons */}
                    {(user || isAdmin) ? (
                        <button onClick={handleLogout} className="btn btn-outline" style={{
                            color: 'var(--danger-color)',
                            borderColor: 'var(--danger-color)'
                        }}>
                            <LogOut size={18} />
                            Logout
                        </button>
                    ) : (
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <Link to="/login" className="btn btn-outline">Login</Link>
                            <Link to="/register" className="btn btn-primary">Register</Link>
                            <Link to="/admin-login" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', alignSelf: 'center' }}>Admin</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
