import { useState, useEffect } from 'react';
import { getTopAnime, searchAnime } from '../services/animeApi';
import SearchBar from '../components/SearchBar';
import AnimeFilter from '../components/AnimeFilter';
import AnimeGrid from '../components/AnimeGrid';
import './Explore.css';

function Explore() {
  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [anime, setAnime] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadAnime() {
      try {
        const data = submittedQuery
          ? await searchAnime(submittedQuery)
          : await getTopAnime();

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
  }, [submittedQuery]);

  function handleSearch(searchTerm) {
    if (searchTerm === submittedQuery) {
      return;
    }

    setLoading(true);
    setError(null);
    setSelectedType('all');
    setSubmittedQuery(searchTerm);
  }

  function handleReset() {
    setQuery('');
    setSelectedType('all');

    if (submittedQuery) {
      setLoading(true);
      setError(null);
      setSubmittedQuery('');
    }
  }

  const filteredAnime =
    selectedType === 'all'
      ? anime
      : anime.filter(
          (item) => item.type?.toLowerCase() === selectedType
        );

  return (
    <section className="explore">
      <div className="explore-intro">
        <h1>Explore Anime</h1>
        <p>Find your next obsession.</p>
      </div>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        onSearch={handleSearch}
      />

      <div className="explore-controls">
        <AnimeFilter
          selectedType={selectedType}
          onTypeChange={setSelectedType}
        />

        <button
          className="explore-reset"
          onClick={handleReset}
          type="button"
        >
          Reset
        </button>
      </div>

      <section className="explore-results">
        <h2>
          {submittedQuery
            ? `Search results for "${submittedQuery}"`
            : 'Discover Anime'}
        </h2>

        {loading ? (
          <p role="status">Loading anime...</p>
        ) : error ? (
          <p role="alert">Error: {error}</p>
        ) : (
          <>
            <p className="explore-count" role="status">
              Showing {filteredAnime.length} of {anime.length} results
            </p>

            <AnimeGrid animeList={filteredAnime} />
          </>
        )}
      </section>
    </section>
  );
}

export default Explore;
