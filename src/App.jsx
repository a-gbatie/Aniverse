import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';

import Home from './pages/Home';
import Explore from './pages/Explore';
import AnimeDetails from './pages/AnimeDetails';
import Watchlist from './pages/Watchlist';
import NotFound from './pages/NotFound';
import Favorites from './pages/Favorites';

function App() {
  return (
    <>
      <Navbar />

      <main className='container'>
        <Routes>
          <Route path='/' element={<Home />} />

          <Route path='/explore' element={<Explore />} />

          <Route
            path='/anime/:id'
            element={<AnimeDetails />}
          />

          <Route
            path='/watchlist'
            element={<Watchlist />}
          />

          <Route
            path='/favorites'
            element={<Favorites />}
          />

          <Route path='*' element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

export default App;