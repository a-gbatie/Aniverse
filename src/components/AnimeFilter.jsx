import './AnimeFilter.css';

function AnimeFilter({ selectedType, onTypeChange }) {
  return (
    <div className='anime-filter'>
      <label htmlFor='anime-type'>Filter by Type:</label>
      <select
        id='anime-type'
        value={selectedType}
        onChange={(e) => onTypeChange(e.target.value)}
      >
        <option value='all'>All types</option>
        <option value='tv'>TV Series</option>
        <option value='movie'>Movie</option>
        <option value='ova'>OVA</option>
        <option value='ona'>ONA</option>
        <option value='special'>Special</option>
        <option value='music'>Music</option>
      </select>
    </div>
  );
}

export default AnimeFilter;
