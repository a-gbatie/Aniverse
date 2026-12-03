const BASE_URL = 'https://kitsu.io/api/edge';

async function fetchAnimeData(endpoint) {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`);

    if (!res.ok) {
      throw new Error(
        `API request failed with status ${res.status}`
      );
    }

    const { data } = await res.json();

    return data;
  } catch (error) {
    console.error('Error fetching anime data:', error);
    throw error;
  }
}

function normalizeAnime(anime) {
  const { id, attributes } = anime;

  return {
    id,
    title: attributes.canonicalTitle,
    synopsis: attributes.synopsis,
    score: attributes.averageRating
      ? Number(attributes.averageRating)
      : null,
    image: attributes.posterImage?.large ?? null,
    episodes: attributes.episodeCount,
    status: attributes.status,
    startDate: attributes.startDate,
    endDate: attributes.endDate,
    type: attributes.subtype,
  };
}

export async function getTopAnime() {
  const data = await fetchAnimeData(
    '/anime?sort=-averageRating&page[limit]=20'
  );

  return data.map(normalizeAnime);
}
