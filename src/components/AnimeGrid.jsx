import AnimeCard from './AnimeCard';
import './AnimeGrid.css';

function AnimeGrid({ animeList }) {
  if (animeList.length === 0) {
    return <p>No anime found.</p>;
  }

  return (
    <div className='anime-grid'>
      {animeList.map((anime) => (
        <AnimeCard
          key={anime.id}
          anime={anime}
        />
      ))}
    </div>
  );
}

export default AnimeGrid;