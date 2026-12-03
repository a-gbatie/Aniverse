import { useState, useEffect } from 'react';
import { getTopAnime } from '../services/animeApi';
import AnimeGrid from '../components/AnimeGrid';
import './Home.css';

function Home() {
  const [anime, setAnime] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadAnime() {
      try {
        const data = await getTopAnime();

        if (!ignore) {
          setAnime(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadAnime();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section className='home'>
      <div className='home-intro'>
        <h1>Welcome to AniVerse</h1>
        <p>Discover your next favorite anime.</p>
      </div>

      <section className='home-section'>
        <h2>Top Rated Anime</h2>

        {loading ? (
          <p role='status'>Loading anime...</p>
        ) : error ? (
          <p role='alert'>Error: {error}</p>
        ) : (
          <AnimeGrid animeList={anime} />
        )}
      </section>
    </section>
  );
}

export default Home;