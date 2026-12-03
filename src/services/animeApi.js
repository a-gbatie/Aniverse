const BASE_URL = 'https://kitsu.io/api/edge';

async function fetchAnime(endpoint) {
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

export async function searchAnime(query) {
  const params = new URLSearchParams({
    'filter[text]': query,
    'page[limit]': 20,
  });

  const data = await fetchAnime(`/anime?${params.toString()}`);

  return data.map(normalizeAnime);
}

export async function getTopAnime() {
  const data = await fetchAnime(
    '/anime?sort=-averageRating&page[limit]=20'
  );

  return data.map(normalizeAnime);
}

export async function getAnimeById(id) {
  const data = await fetchAnime(`/anime/${id}`);
  
  return normalizeAnime(data);
}
