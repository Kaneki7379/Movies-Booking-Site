import React, { useEffect, useState } from 'react';
import API from '../api';

const Dashboard = () => {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        const fetchBookings = async () => {
            const { data } = await API.get('/bookings/my');
            setBookings(data);
        };
        fetchBookings();
    }, []);

    return (
        <div style={{maxWidth:'800px', margin:'2rem auto'}}>
            <h2>My Bookings</h2>
            {bookings.length === 0 && <p>No bookings yet.</p>}
            <ul>
                {bookings.map(b => (
                    <li key={b._id}>
                        {b.seats} seat(s) for <strong>{b.movie.title}</strong> on {new Date(b.bookedAt).toLocaleString()}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Dashboard;
