import { Link } from 'react-router-dom';
import useWatchlist from '../hooks/useWatchlist';
import AnimeGrid from '../components/AnimeGrid';
import './Watchlist.css';

function Watchlist() {
  const { watchlist } = useWatchlist();

  return (
    <section className='watchlist-page'>
      <header className='watchlist-header'>
        <h1>My Watchlist</h1>
        <p>Keep track of the anime you want to watch.</p>
      </header>

      {watchlist.length === 0 ? (
        <div className='watchlist-empty'>
          <span className='watchlist-empty-icon'>♡</span>
          <h2>Your watchlist is empty</h2>
          <p>Discover anime and save your favorites here.</p>

          <Link to='/explore' className='watchlist-explore-link'>
            Explore Anime
          </Link>
        </div>
      ) : (
        <div className='watchlist-results'>
          <p className='watchlist-count'>
            {watchlist.length} anime saved
          </p>

          <AnimeGrid animeList={watchlist} />
        </div>
      )}
    </section>
  );
}

export default Watchlist;