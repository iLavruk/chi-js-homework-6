const BASE_URL = '/api/character';

export async function fetchHeroes(page, signal) {
  const res = await fetch(`${BASE_URL}?page=${page}`, { signal });

  if (!res.ok) {
    throw new Error('Failed to load heroes.');
  }

  const data = await res.json();

  return {
    results: data.results,
    totalCount: data.info.count,
  };
}

export async function fetchHeroById(id, signal) {
  const res = await fetch(`${BASE_URL}/${id}`, { signal });

  if (!res.ok) {
    throw new Error('Failed to load hero.');
  }

  const data = await res.json();

  return data;
}
