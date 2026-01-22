const BASE_URL = 'https://rickandmortyapi.com/api';

export async function fetchHeroes(page, signal) {
  const res = await fetch(`${BASE_URL}/character?page=${page}`, { signal });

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
  const res = await fetch(`${BASE_URL}/character/${id}`, { signal });

  if (!res.ok) {
    throw new Error('Failed to load hero.');
  }

  const data = await res.json();

  return data;
}
