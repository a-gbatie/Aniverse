import { useState, useEffect } from 'react';
import { getTopAnime } from '../services/animeApi';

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

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p role='alert'>Error: {error}</p>;
  }

  return (
    <section>
      <h1>Welcome to AniVerse</h1>
      <p>Discover your next favorite anime!!</p>

      <h2>Top Rated Anime</h2>

      {anime.length === 0 ? (
        <p>No anime found.</p>
      ) : (
        <ul>
          {anime.map((item) => (
            <li key={item.id}>
              <h3>{item.title}</h3>
              <p>Score: {item.score ?? 'Not rated'}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Home;