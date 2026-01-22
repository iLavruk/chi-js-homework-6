const BASE_URL = 'https://rickandmortyapi.com/api';

export async function fetchHeroes(page, signal) {
    const res = await fetch(`${BASE_URL}/character?page=${page}`, { signal });

    if (!res.ok) {
        throw new Error("Не вдалося завантажити список персонажів");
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
        throw new Error("Не вдалося завантажити дані персонажа");
    }

    const data = await res.json();

    return data;
}