import React, { useState, useEffect} from 'react'
import Search from './components/Search.jsx'
import Spinner from './components/Spinner.jsx';
import MovieCard from './components/MovieCard.jsx';
import './index.css'
import { useDebounce } from 'react-use'
const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_KEY;
const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  },
};
const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [errorMessage, setErrorMessage] = useState(null);
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);

 useDebounce(
  () => {
    fetchMovies(searchTerm);
  },
  300,
  [searchTerm]
);


  const fetchMovies = async(query = '') => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const endpoint = query 
      ?
      `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}&include_adult=false&page=1`

      :
      `${API_BASE_URL}/discover/movie?sort_by=popularity.desc&include_adult=false&include_video=false&page=1`;
      const response = await fetch(endpoint, API_OPTIONS);
      if(!response.ok) {
        throw new Error("Failed to fetch movies");
      }
      const data = await response.json();
      if(data.results.length === 0) {
        setErrorMessage("No movies found");
        setMovies([]);
      } else {
        setErrorMessage(null);
        setMovies(data.results);
      }
    } catch(error) {
      console.error("Error fetching movies:", error);
      setErrorMessage("Error fetching movies. Please try again later.");
    }
    finally {
      setIsLoading(false);
      }
  }
    
  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm]);
  return (
    <main>
      <div className='pattern'/>
        
      <div className='wrapper'>
          <header>
            <img src="./hero.png" alt="hero banner" />
            <h1>
              Find <span className='text-gradient'>Movies</span> You'll enjoy
              without the hassle of endless scrolling.
            </h1>
            <Search searchTerm= {searchTerm} setSearchTerm= {setSearchTerm} />
          </header>

          <section className='all-movies'>
            <h2 className='mt-[40px]'>All Movies</h2>
            {isLoading ? (
              <Spinner />
            ) : errorMessage ? (
              <p className='error-message'>{errorMessage}</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-5">
  {movies.map((movie) => (
    <MovieCard key={movie.id} movie={movie} />
  ))}
</div>

            )}

          </section>
          
      </div>
      
    </main>
  ) 
}

export default App
