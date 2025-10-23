import React, { useState } from 'react';
import MovieCard from './components/MovieCard';
import './App.css';

const API_URL = 'https://www.omdbapi.com/?apikey=9252a8a4';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState('');

  const searchMovies = async (title) => {
    try {
      const response = await fetch(`${API_URL}&s=${title}`);
      const data = await response.json();

      if (data.Response === 'True') {
        setMovies(data.Search);
        setError('');
      } else {
        setMovies([]);
        setError('No movies found.');
      }
    } catch (err) {
      console.error(err);
      setError('Failed to fetch movies.');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') searchMovies(searchTerm);
  };

  return (
    <div className="app">
      <h1>🎬 Movie Search App</h1>
      <div className="search">
        <input
          type="text"
          placeholder="Search for movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={() => searchMovies(searchTerm)}>Search</button>
      </div>
      {error && <p className="error">{error}</p>}
      <div className="container">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default App;
