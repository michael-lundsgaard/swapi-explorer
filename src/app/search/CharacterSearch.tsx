'use client';

import { CharacterCard } from '@/components/molecules/CharacterCard';
import type { Character } from '@/models/character';
import { useState } from 'react';

export function CharacterSearch() {
	const [query, setQuery] = useState('');
	const [results, setResults] = useState<Character[]>([]);
	const [loading, setLoading] = useState(false);
	const [hasSearched, setHasSearched] = useState(false);

	async function handleSearch(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault();
		const trimmed = query.trim();
		if (!trimmed) return;

		setLoading(true);
		setHasSearched(true);

		try {
			const res = await fetch(`https://swapi.dev/api/people/?search=${encodeURIComponent(trimmed)}`);
			if (!res.ok) throw new Error('Search failed');
			const data = await res.json();
			setResults(data.results as Character[]);
		} catch {
			setResults([]);
		} finally {
			setLoading(false);
		}
	}

	return (
		<div>
			<form onSubmit={handleSearch} className="flex gap-2 mb-6">
				<input
					type="search"
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					placeholder="e.g. Luke, Leia, Vader…"
					className="flex-1 rounded-lg border border-neutral-300 px-4 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
				/>
				<button
					type="submit"
					disabled={loading || !query.trim()}
					className="rounded-lg bg-purple-600 px-5 py-2 text-sm font-medium text-white hover:bg-purple-700 disabled:opacity-50 transition-colors"
				>
					{loading ? 'Searching…' : 'Search'}
				</button>
			</form>

			{hasSearched && !loading && results.length === 0 && (
				<p className="text-sm text-neutral-500">No characters found for &ldquo;{query}&rdquo;.</p>
			)}

			{results.length > 0 && (
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{results.map((character) => (
						<CharacterCard key={character.url} character={character} />
					))}
				</div>
			)}
		</div>
	);
}
