import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className='navbar'>
      <Link to='/' className='logo'>
        Ani<span>Verse</span>
      </Link>

      <nav aria-label='Main navigation'>
        <NavLink to='/' end>
          Home
        </NavLink>

        <NavLink to='/explore'>
          Explore
        </NavLink>

        <NavLink to='/watchlist'>
          My Watchlist
        </NavLink>

        <NavLink to='/favorites'>
          My Favorites
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;