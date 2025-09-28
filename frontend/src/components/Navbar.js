import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const token = localStorage.getItem('token');
    const logout = () => localStorage.removeItem('token');

    return (
        <nav>
            <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>MovieBooking</div>
            <div>
                <Link to="/">Home</Link>
                {token ? (
                    <>
                        <Link to="/dashboard">Dashboard</Link>
                        <button onClick={logout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
