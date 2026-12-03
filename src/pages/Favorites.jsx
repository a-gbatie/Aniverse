import { Link } from 'react-router-dom';
import useFavorites from '../hooks/useFavorites';
import AnimeGrid from '../components/AnimeGrid';
import './Favorites.css';

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <section className='favorites-page'>
      <header className='favorites-header'>
        <h1>My Favorites</h1>
        <p>A collection of the anime you love.</p>
      </header>

      {favorites.length === 0 ? (
        <div className='favorites-empty'>
          <span
            className='favorites-empty-icon'
            aria-hidden='true'
          >
            ♡
          </span>

          <h2>No favorites yet</h2>

          <p>
            Discover anime you love and add them
            to your favorites.
          </p>

          <Link
            to='/explore'
            className='favorites-explore-link'
          >
            Explore Anime
          </Link>
        </div>
      ) : (
        <div className='favorites-results'>
          <p className='favorites-count'>
            {favorites.length}{' '}
            {favorites.length === 1 ? 'favorite' : 'favorites'}
          </p>

          <AnimeGrid animeList={favorites} />
        </div>
      )}
    </section>
  );
}

export default Favorites;
