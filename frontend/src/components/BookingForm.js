import React, { useState } from 'react';
import API from '../api';

const BookingForm = ({ movieId }) => {
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [message, setMessage] = useState('');

    const seats = Array.from({length: 20}, (_, i) => i + 1);

    const toggleSeat = (seat) => {
        setSelectedSeats(prev => 
            prev.includes(seat) ? prev.filter(s => s !== seat) : [...prev, seat]
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(selectedSeats.length === 0) {
            setMessage("Select at least one seat!");
            return;
        }
        try {
            await API.post('/bookings', { movie: movieId, seats: selectedSeats.length });
            setMessage("Booking successful!");
            setSelectedSeats([]);
        } catch (error) {
            setMessage("Booking failed!");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h3>Select Your Seats:</h3>
            <div className="seat-grid">
                {seats.map(seat => (
                    <div 
                        key={seat} 
                        className={`seat ${selectedSeats.includes(seat) ? 'selected' : ''}`}
                        onClick={() => toggleSeat(seat)}
                    >
                        {seat}
                    </div>
                ))}
            </div>
            <button type="submit">Book {selectedSeats.length} Seat(s)</button>
            {message && <p>{message}</p>}
        </form>
    );
};

export default BookingForm;
