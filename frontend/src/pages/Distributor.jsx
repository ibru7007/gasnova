import { useState, useEffect } from 'react';
import { MapPin, Phone } from 'lucide-react';

const API = 'http://localhost:5000/api';

const Distributor = () => {
    const [distributors, setDistributors] = useState([]);
    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchDistributors = async () => {
            try {
                const res = await fetch(`${API}/distributors`);
                const data = await res.json();
                setDistributors(data);
            } catch {
                console.error('Failed to load distributors');
            }
        };
        fetchDistributors();
    }, []);

    const filteredDistributors = distributors.filter(d =>
        d.area.toLowerCase().includes(search.toLowerCase()) ||
        d.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <h2 className="page-title">Distributor Locator</h2>

            <div className="input-group" style={{ maxWidth: '400px', marginBottom: '2rem' }}>
                <input
                    type="text"
                    className="input-field"
                    placeholder="Search by Area or Name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {filteredDistributors.map(dist => (
                    <div key={dist._id} className="card">
                        <h3 style={{ marginBottom: '0.5rem', color: 'var(--primary-color)' }}>{dist.name}</h3>
                        <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                            <MapPin size={16} style={{ marginRight: '0.5rem' }} />
                            {dist.area}
                        </div>
                        <p style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>{dist.address}</p>
                        <div style={{ display: 'flex', alignItems: 'center', fontWeight: 'bold' }}>
                            <Phone size={16} style={{ marginRight: '0.5rem' }} />
                            {dist.contact}
                        </div>
                    </div>
                ))}
                {filteredDistributors.length === 0 && (
                    <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-secondary)' }}>
                        No distributors found matching your search.
                    </p>
                )}
            </div>
        </div>
    );
};

export default Distributor;
