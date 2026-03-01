import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Flame } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const isAdmin = user?.role === 'admin';
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link';

    return (
        <nav className="navbar">
            <div className="navbar-inner">

                {/* Logo */}
                <Link to="/" className="navbar-brand">
                    <Flame size={22} fill="white" color="white" />
                    <span>Gas</span><strong>Nova</strong>
                </Link>

                {/* Links */}
                <div className="navbar-links">

                    {/* User links */}
                    {user && !isAdmin && (
                        <>
                            <Link to="/dashboard" className={isActive('/dashboard')}>Dashboard</Link>
                            <Link to="/book-cylinder" className={isActive('/book-cylinder')}>Book Cylinder</Link>
                            <Link to="/complaint" className={isActive('/complaint')}>Complaints</Link>
                            <Link to="/distributors" className={isActive('/distributors')}>Distributors</Link>
                            <Link to="/profile" className={isActive('/profile')}>
                                <User size={15} style={{ verticalAlign: 'middle', marginRight: 3 }} />
                                Profile
                            </Link>
                        </>
                    )}

                    {/* Admin links */}
                    {isAdmin && (
                        <>
                            <Link to="/admin-dashboard" className={isActive('/admin-dashboard')}>Dashboard</Link>
                            <Link to="/admin/users" className={isActive('/admin/users')}>Users</Link>
                            <Link to="/admin/products" className={isActive('/admin/products')}>Products</Link>
                            <Link to="/admin/complaints" className={isActive('/admin/complaints')}>Complaints</Link>
                            <Link to="/admin/distributors" className={isActive('/admin/distributors')}>Distributors</Link>
                        </>
                    )}

                    {/* Auth */}
                    {user ? (
                        <button onClick={handleLogout} className="nav-btn-logout">
                            <LogOut size={15} />
                            Logout
                        </button>
                    ) : (
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <Link to="/admin-login" className="nav-link">Admin</Link>
                            <Link to="/login" className="nav-link">Login</Link>
                            <Link to="/register" className="nav-btn-login">Register</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
