import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { MapPin, CheckCircle } from 'lucide-react';
import playPaymentSuccess from '../utils/paymentSound';

const API = 'http://localhost:5000/api';

const BookCylinder = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [addresses, setAddresses] = useState([]);
    const [selectedAddress, setSelectedAddress] = useState('');
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState('');
    const [bookingSuccess, setBookingSuccess] = useState(null);
    const [deliveryDate, setDeliveryDate] = useState('');
    const [dateError, setDateError] = useState('');

    // Calculate min and max delivery dates
    const getDateString = (date) => date.toISOString().split('T')[0];
    const today = new Date();
    const minDate = getDateString(today);
    const maxDate = getDateString(new Date(today.getTime() + 4 * 24 * 60 * 60 * 1000));

    useEffect(() => {
        if (user && user.addresses) {
            setAddresses(user.addresses);
            const defaultAddr = user.addresses.find(a => a.isDefault);
            if (defaultAddr) setSelectedAddress(defaultAddr.id);
            else if (user.addresses.length > 0) setSelectedAddress(user.addresses[0].id);
        }

        // Fetch products from API
        const fetchProducts = async () => {
            try {
                const res = await fetch(`${API}/products`);
                const data = await res.json();
                if (data.length > 0) {
                    setProducts(data);
                } else {
                    // Fallback defaults if no products in DB
                    setProducts([
                        { _id: 'p1', name: '14.2 kg Domestic Cylinder', price: 900, weight: '14.2 kg' },
                        { _id: 'p2', name: '5 kg Domestic Cylinder', price: 350, weight: '5 kg' },
                        { _id: 'p3', name: '19 kg Commercial Cylinder', price: 1800, weight: '19 kg' },
                    ]);
                }
            } catch {
                setProducts([
                    { _id: 'p1', name: '14.2 kg Domestic Cylinder', price: 900, weight: '14.2 kg' },
                    { _id: 'p2', name: '5 kg Domestic Cylinder', price: 350, weight: '5 kg' },
                    { _id: 'p3', name: '19 kg Commercial Cylinder', price: 1800, weight: '19 kg' },
                ]);
            }
        };
        fetchProducts();
    }, [user]);

    const handleDeliveryDateChange = (e) => {
        const val = e.target.value;
        setDeliveryDate(val);
        if (val < minDate || val > maxDate) {
            setDateError(`Please select a date between ${minDate} and ${maxDate}`);
        } else {
            setDateError('');
        }
    };

    const handleBooking = async (e) => {
        e.preventDefault();
        if (!selectedAddress || !selectedProduct) return;
        if (!deliveryDate || deliveryDate < minDate || deliveryDate > maxDate) {
            setDateError(`Please select a date between ${minDate} and ${maxDate}`);
            return;
        }

        const product = products.find(p => (p._id || p.id) === selectedProduct);
        const address = addresses.find(a => a.id === selectedAddress);

        const bookingData = {
            user: user._id,
            productName: product.name,
            amount: product.price,
            address: `${address.street}, ${address.city}, ${address.zip}`,
            deliveryDate: deliveryDate,
        };

        try {
            const res = await fetch(`${API}/bookings`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user?.token}`,
                },
                body: JSON.stringify(bookingData),
            });
            const saved = await res.json();
            if (res.ok) {
                setBookingSuccess(saved.refId);
                playPaymentSuccess();
            } else {
                alert(saved.message || 'Booking failed');
            }
        } catch {
            alert('Server error. Please try again.');
        }
    };

    if (bookingSuccess) {
        return (
            <div className="container" style={{ marginTop: '2rem', textAlign: 'center' }}>
                <div className="card" style={{ padding: '3rem' }}>
                    <CheckCircle size={64} color="#4ade80" style={{ marginBottom: '1rem', filter: 'drop-shadow(0 0 12px rgba(74,222,128,0.6))' }} />
                    <h2 style={{ color: '#4ade80', marginBottom: '1rem', fontSize: '1.6rem' }}>Booking Successful! 🎉</h2>
                    <p style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'rgba(255,255,255,0.7)' }}>Your booking reference number is:</p>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff6b2b', marginBottom: '2rem', letterSpacing: '2px', textShadow: '0 0 20px rgba(255,107,43,0.5)' }}>
                        {bookingSuccess}
                    </div>
                    <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '2rem', fontSize: '0.9rem' }}>
                        You can track your booking status in the history section.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Link to="/history" className="btn btn-primary">View History</Link>
                        <Link to="/dashboard" className="btn btn-outline">Go to Dashboard</Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <h2 className="page-title">Book Cylinder</h2>

            {addresses.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                    <MapPin size={48} color="var(--text-secondary)" style={{ marginBottom: '1rem' }} />
                    <h3>No Delivery Address Found</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                        Please add a delivery address to proceed with booking.
                    </p>
                    <Link to="/addresses" className="btn btn-primary">Add Address</Link>
                </div>
            ) : (
                <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <form onSubmit={handleBooking}>
                        <div className="input-group">
                            <label className="input-label">Select Product</label>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {products.map(product => (
                                    <label key={product._id || product.id} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        padding: '1rem',
                                        border: selectedProduct === (product._id || product.id) ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                                        borderRadius: 'var(--radius-md)',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}>
                                        <input
                                            type="radio"
                                            name="product"
                                            value={product._id || product.id}
                                            checked={selectedProduct === (product._id || product.id)}
                                            onChange={(e) => setSelectedProduct(e.target.value)}
                                            style={{ marginRight: '1rem' }}
                                        />
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontWeight: 600 }}>{product.name}</div>
                                            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{product.weight}</div>
                                        </div>
                                        <div style={{ fontWeight: 'bold', color: 'var(--primary-color)' }}>₹{product.price}</div>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="input-group">
                            <label className="input-label">Delivery Address</label>
                            <select
                                className="input-field"
                                value={selectedAddress}
                                onChange={(e) => setSelectedAddress(e.target.value)}
                                required
                            >
                                {addresses.map(addr => (
                                    <option key={addr.id} value={addr.id}>
                                        {addr.street}, {addr.city} ({addr.zip})
                                    </option>
                                ))}
                            </select>
                            <div style={{ marginTop: '0.5rem' }}>
                                <Link to="/addresses" style={{ color: 'var(--primary-color)', fontSize: '0.9rem' }}>+ Manage Addresses</Link>
                            </div>
                        </div>

                        <div className="input-group">
                            <label className="input-label">Delivery Date</label>
                            <input
                                type="date"
                                className="input-field"
                                value={deliveryDate}
                                onChange={handleDeliveryDateChange}
                                min={minDate}
                                max={maxDate}
                                required
                            />
                            <div style={{ marginTop: '0.4rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                You can select a delivery date within 4 days from today ({minDate} to {maxDate})
                            </div>
                            {dateError && (
                                <div style={{ marginTop: '0.4rem', fontSize: '0.85rem', color: 'var(--danger, #f87171)' }}>
                                    {dateError}
                                </div>
                            )}
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={!selectedAddress || !selectedProduct || !deliveryDate || !!dateError}>
                            Confirm Booking
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default BookCylinder;
