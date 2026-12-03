import { Link } from 'react-router-dom';
import WatchlistButton from './WatchlistButton';
import FavoriteButton from './FavoriteButton';
import './AnimeCard.css';

function AnimeCard({ anime }) {
  const { id, title, image, score, episodes, type } = anime;

  return (
    <article className='anime-card'>
      <div className='anime-card-image'>
        {image ? (
          <img
            src={image}
            alt={`${title} poster`}
            loading='lazy'
          />
        ) : (
          <div className='anime-card-placeholder'>
            No image available
          </div>
        )}

        <FavoriteButton anime={anime} />
      </div>

      <div className='anime-card-content'>
        <h3 className='anime-card-title'>{title}</h3>

        <p className='anime-card-score'>
          ★ {score != null ? `${score}%` : 'Not rated'}
        </p>

        <div className='anime-card-meta'>
          <span>{type?.toUpperCase() || 'Unknown'}</span>

          <span>
            {episodes ?? 'Unknown'} episodes
          </span>
        </div>

        <div className='anime-card-actions'>
          <Link
            to={`/anime/${id}`}
            className='anime-card-link'
          >
            View Details
          </Link>

          <WatchlistButton anime={anime} />
        </div>
      </div>
    </article>
  );
}

export default AnimeCard;