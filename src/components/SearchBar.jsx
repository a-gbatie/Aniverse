import './SearchBar.css';

function SearchBar({ query, onQueryChange, onSearch }) {
  function handleSubmit(e) {
    e.preventDefault();

    if (!query.trim()) {
      return;
    }

    onSearch(query.trim());
  }

  return (
    <form 
      className='search-bar' 
      onSubmit={handleSubmit}
      role='search'
    >
      <input
        type='search'
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder='Search for an anime...'
        aria-label='Search anime by title'
      />

      <button type='submit' disabled={!query.trim()}>
        Search
      </button>
    </form>
  );
}

export default SearchBar;
