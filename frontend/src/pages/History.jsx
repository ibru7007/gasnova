import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Clock, Package, CheckCircle, Truck, XCircle } from 'lucide-react';

const API = 'http://localhost:5000/api';

const History = () => {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        if (user && user._id) {
            const fetchBookings = async () => {
                try {
                    const res = await fetch(`${API}/bookings/user/${user._id}`, {
                        headers: { 'Authorization': `Bearer ${user?.token}` },
                    });
                    const data = await res.json();
                    setBookings(data.reverse());
                } catch {
                    console.error('Failed to load bookings');
                }
            };
            fetchBookings();
        }
    }, [user]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered': return 'var(--success-color)';
            case 'Dispatched': return 'var(--warning-color)';
            case 'Cancelled': return 'var(--danger-color)';
            default: return 'var(--secondary-color)';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Delivered': return <CheckCircle size={16} />;
            case 'Dispatched': return <Truck size={16} />;
            case 'Cancelled': return <XCircle size={16} />;
            default: return <Package size={16} />;
        }
    };

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <h2 className="page-title">Booking History</h2>

            {bookings.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                    <Clock size={48} color="var(--text-secondary)" style={{ marginBottom: '1rem' }} />
                    <h3>No Bookings Found</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>You haven't made any bookings yet.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {bookings.map(booking => (
                        <div key={booking._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                            <div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                                    Reference ID: {booking.refId}
                                </div>
                                <h4 style={{ marginBottom: '0.25rem' }}>{booking.productName}</h4>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                    {booking.date} | ₹{booking.amount}
                                </div>
                            </div>

                            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                <span className="status-badge" style={{
                                    backgroundColor: `${getStatusColor(booking.status)}20`,
                                    color: getStatusColor(booking.status),
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    marginBottom: '0.5rem'
                                }}>
                                    {getStatusIcon(booking.status)}
                                    {booking.status}
                                </span>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {booking.address}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default History;
