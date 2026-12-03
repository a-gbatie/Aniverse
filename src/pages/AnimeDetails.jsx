import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getAnimeById } from '../services/animeApi';
import WatchlistButton from '../components/WatchlistButton';
import FavoriteButton from '../components/FavoriteButton';
import './AnimeDetails.css';

function formatDate(date) {
  if (!date) {
    return 'Unknown';
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Unknown';
  }

  return parsedDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function AnimeDetailsContent({ id }) {

  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadAnime() {
      try {
        const data = await getAnimeById(id);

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
  }, [id]);

  if (loading) {
    return <p role='status'>Loading anime details...</p>;
  }

  if (error) {
    return (
      <section className='anime-details-state'>
        <h1>Unable to load anime</h1>
        <p role='alert'>{error}</p>
        <Link to='/explore'>Back to Explore</Link>
      </section>
    );
  }

  if (!anime) {
    return (
      <section className='anime-details-state'>
        <h1>Anime not found</h1>
        <Link to='/explore'>Back to Explore</Link>
      </section>
    );
  }

  const {
    title,
    synopsis,
    score,
    image,
    episodes,
    status,
    startDate,
    endDate,
    type,
  } = anime;

  return (
    <section className='anime-details'>
      <Link
        to='/explore'
        className='anime-details-back'
      >
        ← Back to Explore
      </Link>

      <div className='anime-details-hero'>
        <div className='anime-details-poster'>
          {image ? (
            <img src={image} alt={`${title} poster`} />
          ) : (
            <div className='anime-details-placeholder'>
              No image available
            </div>
          )}
        </div>

        <div className='anime-details-info'>
          <h1>{title}</h1>

          <p className='anime-details-score'>
            ★ {score != null ? `${score}%` : 'Not rated'}
          </p>

          <div className='anime-details-tags'>
            <span>{type?.toUpperCase() || 'Unknown'}</span>
            <span>{episodes ?? 'Unknown'} episodes</span>
            <span>{status || 'Unknown status'}</span>
          </div>
          
          <div className='anime-details-actions'>
            <WatchlistButton anime={anime} />
            <FavoriteButton anime={anime} />
          </div>

          <div className='anime-details-dates'>
            <p>
              <strong>Start date:</strong>{' '}
              {formatDate(startDate)}
            </p>

            <p>
              <strong>End date:</strong>{' '}
              {formatDate(endDate)}
            </p>
          </div>
        </div>
      </div>

      <section className='anime-details-synopsis'>
        <h2>Synopsis</h2>
        <p>{synopsis || 'No synopsis available.'}</p>
      </section>
    </section>
  );
}

function AnimeDetails() {
  const { id } = useParams();

  return <AnimeDetailsContent key={id} id={id} />;
}

export default AnimeDetails;
