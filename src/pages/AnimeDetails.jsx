import { useParams } from 'react-router-dom';

function AnimeDetails() {
  const { id } = useParams();

  return (
    <section>
      <h1>Anime Details</h1>
      <p>Anime ID: {id}</p>
    </section>
  );
}

export default AnimeDetails;