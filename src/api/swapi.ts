import type { Character } from '@/models/character';
import type { Film } from '@/models/film';
import type { Planet } from '@/models/planet';

export interface SwapiListResponse<T> {
	count: number;
	next: string | null;
	previous: string | null;
	results: T[];
}

const BASE_URL = 'https://swapi.dev/api';

export async function getPeople(): Promise<SwapiListResponse<Character>> {
	const res = await fetch(`${BASE_URL}/people`);
	if (!res.ok) throw new Error('Failed to fetch people');
	return res.json();
}

export async function getPerson(id: string | number): Promise<Character> {
	const res = await fetch(`${BASE_URL}/people/${id}`);
	if (!res.ok) throw new Error(`Failed to fetch person with id: ${id}`);
	return res.json();
}

export async function searchPeople(query: string): Promise<SwapiListResponse<Character>> {
	const res = await fetch(`${BASE_URL}/people/?search=${encodeURIComponent(query)}`);
	if (!res.ok) throw new Error('Failed to search people');
	return res.json();
}

export async function getFilms(): Promise<SwapiListResponse<Film>> {
	const res = await fetch(`${BASE_URL}/films`);
	if (!res.ok) throw new Error('Failed to fetch films');
	return res.json();
}

export async function getPlanets(): Promise<SwapiListResponse<Planet>> {
	const res = await fetch(`${BASE_URL}/planets`);
	if (!res.ok) throw new Error('Failed to fetch planets');
	return res.json();
}
