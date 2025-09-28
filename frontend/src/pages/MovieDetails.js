import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api';
import BookingForm from '../components/BookingForm';

const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        const fetchMovie = async () => {
            const { data } = await API.get(`/movies/${id}`);
            setMovie(data);
        };
        fetchMovie();
    }, [id]);

    if(!movie) return <p style={{textAlign: 'center'}}>Loading...</p>;

    return (
        <div className="movie-details">
            <h1>{movie.title}</h1>
            <img src={movie.posterUrl} alt={movie.title} />
            <p><span>Release Date:</span> {new Date(movie.releaseDate).toDateString()}</p>
            <p>{movie.description}</p>
            <BookingForm movieId={movie._id} />
        </div>
    );
};

export default MovieDetails;
