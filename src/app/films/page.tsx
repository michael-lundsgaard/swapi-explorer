import { getFilms } from '@/api/swapi';
import { Heading } from '@/components/atoms/Heading';
import { StrategyBanner } from '@/components/atoms/StrategyBanner';
import { FilmCard } from '@/components/molecules/FilmCard';

// force-static: Next.js pre-renders this page at build time.
// fetch() calls are cached — the API is never hit at request time.
export const dynamic = 'force-static';

export default async function FilmsPage() {
	const data = await getFilms();
	const renderedAt = new Date().toISOString();

	const sorted = [...data.results].sort((a, b) => a.episode_id - b.episode_id);

	return (
		<>
			<Heading>Films</Heading>
			<div className="mt-4">
				<StrategyBanner strategy="SSG" renderedAt={renderedAt} />
			</div>
			<div className="grid gap-4 sm:grid-cols-2">
				{sorted.map((film) => (
					<FilmCard key={film.url} film={film} />
				))}
			</div>
		</>
	);
}
