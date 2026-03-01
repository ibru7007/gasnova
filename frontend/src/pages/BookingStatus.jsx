import { useState } from 'react';
import { Search } from 'lucide-react';

const API = 'http://localhost:5000/api';

const BookingStatus = () => {
    const [bookingId, setBookingId] = useState('');
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const handleSearch = async (e) => {
        e.preventDefault();
        setError('');
        setResult(null);

        try {
            const res = await fetch(`${API}/bookings/search/${bookingId.trim()}`);
            if (res.ok) {
                const data = await res.json();
                setResult(data);
            } else {
                setError('Booking ID not found. Please check and try again.');
            }
        } catch {
            setError('Server error. Please try again later.');
        }
    };

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <h2 className="page-title">Track Booking Status</h2>

            <div className="card" style={{ maxWidth: '500px', margin: '0 auto' }}>
                <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                    <input
                        type="text"
                        className="input-field"
                        placeholder="Enter Booking Reference ID (e.g. B12345678)"
                        value={bookingId}
                        onChange={(e) => setBookingId(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn btn-primary">
                        <Search size={18} /> Track
                    </button>
                </form>

                {error && <div style={{ color: 'var(--danger-color)', textAlign: 'center' }}>{error}</div>}

                {result && (
                    <div style={{ textAlign: 'center', animation: 'fadeIn 0.3s ease' }}>
                        <h3 style={{ marginBottom: '1rem', color: 'var(--primary-color)' }}>Status: {result.status}</h3>
                        <div style={{ textAlign: 'left', backgroundColor: 'var(--background-color)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                            <p><strong>Booking ID:</strong> {result.refId}</p>
                            <p><strong>Date:</strong> {result.date}</p>
                            <p><strong>Product:</strong> {result.productName}</p>
                            <p><strong>Amount:</strong> ₹{result.amount}</p>
                            <p><strong>Address:</strong> {result.address}</p>
                        </div>

                        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                            <div style={{
                                width: '30px', height: '30px', borderRadius: '50%',
                                backgroundColor: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', opacity: 1
                            }}>1</div>
                            <div style={{
                                width: '50px', height: '2px', backgroundColor: result.status !== 'Booked' ? 'var(--primary-color)' : '#ddd', alignSelf: 'center'
                            }}></div>
                            <div style={{
                                width: '30px', height: '30px', borderRadius: '50%',
                                backgroundColor: result.status !== 'Booked' ? 'var(--primary-color)' : '#ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
                            }}>2</div>
                            <div style={{
                                width: '50px', height: '2px', backgroundColor: result.status === 'Delivered' ? 'var(--primary-color)' : '#ddd', alignSelf: 'center'
                            }}></div>
                            <div style={{
                                width: '30px', height: '30px', borderRadius: '50%',
                                backgroundColor: result.status === 'Delivered' ? 'var(--primary-color)' : '#ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
                            }}>3</div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem', padding: '0 1rem' }}>
                            <span>Booked</span>
                            <span>Dispatched</span>
                            <span>Delivered</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BookingStatus;
