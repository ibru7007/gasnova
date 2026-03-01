import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { MapPin, CheckCircle } from 'lucide-react';

const BookCylinder = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [addresses, setAddresses] = useState([]);
    const [selectedAddress, setSelectedAddress] = useState('');
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState('');
    const [bookingSuccess, setBookingSuccess] = useState(null);

    useEffect(() => {
        if (user && user.addresses) {
            setAddresses(user.addresses);
            const defaultAddr = user.addresses.find(a => a.isDefault);
            if (defaultAddr) setSelectedAddress(defaultAddr.id);
            else if (user.addresses.length > 0) setSelectedAddress(user.addresses[0].id);
        }

        const storedProducts = JSON.parse(localStorage.getItem('products') || '[]');
        if (storedProducts.length === 0) {
            const defaultProducts = [
                { id: 'p1', name: '14.2 kg Domestic Cylinder', price: 900, weight: '14.2 kg' },
                { id: 'p2', name: '5 kg Domestic Cylinder', price: 350, weight: '5 kg' },
                { id: 'p3', name: '19 kg Commercial Cylinder', price: 1800, weight: '19 kg' },
            ];
            localStorage.setItem('products', JSON.stringify(defaultProducts));
            setProducts(defaultProducts);
        } else {
            setProducts(storedProducts);
        }
    }, [user]);

    const handleBooking = (e) => {
        e.preventDefault();
        if (!selectedAddress || !selectedProduct) return;

        const bookingRef = 'B' + Date.now().toString().slice(-8);
        const product = products.find(p => p.id === selectedProduct);
        const address = addresses.find(a => a.id === selectedAddress);

        const newBooking = {
            id: bookingRef,
            userId: user.email,
            date: new Date().toLocaleDateString(),
            status: 'Booked',
            productName: product.name,
            amount: product.price,
            address: `${address.street}, ${address.city}, ${address.zip}`
        };

        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        bookings.push(newBooking);
        localStorage.setItem('bookings', JSON.stringify(bookings));

        setBookingSuccess(bookingRef);
    };

    if (bookingSuccess) {
        return (
            <div className="container" style={{ marginTop: '2rem', textAlign: 'center' }}>
                <div className="card" style={{ padding: '3rem' }}>
                    <CheckCircle size={64} color="var(--success-color)" style={{ marginBottom: '1rem' }} />
                    <h2 style={{ color: 'var(--success-color)', marginBottom: '1rem' }}>Booking Successful!</h2>
                    <p style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Your booking reference number is:</p>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-color)', marginBottom: '2rem' }}>
                        {bookingSuccess}
                    </div>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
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
                                    <label key={product.id} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        padding: '1rem',
                                        border: selectedProduct === product.id ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                                        borderRadius: 'var(--radius-md)',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}>
                                        <input
                                            type="radio"
                                            name="product"
                                            value={product.id}
                                            checked={selectedProduct === product.id}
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

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={!selectedAddress || !selectedProduct}>
                            Confirm Booking
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default BookCylinder;
