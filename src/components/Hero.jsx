import { Link } from 'react-router-dom';
import './Hero.css';

function Hero({ anime }) {
  if (!anime) {
    return null;
  }

  const {
    id,
    title,
    synopsis,
    image,
    score,
    type,
    episodes,
  } = anime;

  return (
    <section className='hero'>
      <div className='hero-content'>
        <span className='hero-label'>
          ✦ Featured Anime
        </span>

        <h1 className='hero-title'>{title}</h1>

        <div className='hero-meta'>
          {score && (
            <span className='hero-score'>
              ★ {score}%
            </span>
          )}

          {type && <span>{type.toUpperCase()}</span>}

          {episodes && (
            <span>{episodes} episodes</span>
          )}
        </div>

        <p className='hero-synopsis'>
          {synopsis || 'Discover more about this anime.'}
        </p>

        <div className='hero-actions'>
          <Link
            to={`/anime/${id}`}
            className='hero-primary-btn'
          >
            View Details →
          </Link>

          <Link
            to='/explore'
            className='hero-secondary-btn'
          >
            Explore Anime
          </Link>
        </div>
      </div>

      {image && (
        <div className='hero-image'>
          <img src={image} alt={`${title} poster`} />
        </div>
      )}
    </section>
  );
}

export default Hero;
