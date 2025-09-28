import React, { useEffect, useState } from 'react';
import API from '../api';
import MovieCard from '../components/MovieCard';

const Home = () => {
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchMovies = async () => {
            const { data } = await API.get('/movies');
            setMovies(data);
        };
        fetchMovies();
    }, []);

    const filtered = movies.filter(m => m.title.toLowerCase().includes(search.toLowerCase()));

    return (
        <div>
            <div style={{textAlign:'center', margin:'1rem'}}>
                <input 
                    type="text" 
                    placeholder="Search movies..." 
                    value={search} 
                    onChange={e => setSearch(e.target.value)}
                    style={{padding:'0.5rem', width:'300px', borderRadius:'5px'}}
                />
            </div>
            <div className="movie-grid">
                {filtered.map(movie => <MovieCard key={movie._id} movie={movie} />)}
            </div>
        </div>
    );
};

export default Home;
