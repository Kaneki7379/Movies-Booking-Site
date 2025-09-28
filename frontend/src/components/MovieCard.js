import React from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => (
    <div className="movie-card">
        <img src={movie.posterUrl} alt={movie.title} />
        <h3>{movie.title}</h3>
        <Link to={`/movie/${movie._id}`}>
            <button>Book Now</button>
        </Link>
    </div>
);

export default MovieCard;
