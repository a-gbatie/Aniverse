import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTopAnime } from '../services/animeApi';
import AnimeGrid from '../components/AnimeGrid';
import Hero from '../components/Hero';
import './Home.css';

function Home() {
  const [anime, setAnime] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const featuredAnime = anime[0];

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
    <section className='home-page'>
      <div className='home-intro'>
        <h1>Welcome to AniVerse</h1>
        <p>Discover your next favorite anime.</p>
      </div>

      {loading ? (
        <p role='status'>Loading anime...</p>
      ) : error ? (
        <p role='alert'>Error: {error}</p>
      ) : (
        <>
          <Hero anime={featuredAnime} />

          <section className='home-section'>
            <div className='section-heading'>
              <h2>Top Rated Anime</h2>

              <Link
                to='/explore'
                className='section-link'
              >
                Explore more →
              </Link>
            </div>

            <AnimeGrid animeList={anime} />
          </section>
        </>
      )}
    </section>
  );
}

export default Home;
