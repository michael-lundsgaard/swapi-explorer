import { getPlanets } from '@/api/swapi';
import { Heading } from '@/components/atoms/Heading';
import { StrategyBanner } from '@/components/atoms/StrategyBanner';
import { PlanetCard } from '@/components/molecules/PlanetCard';

// revalidate: Next.js serves the cached static page but re-generates it in
// the background at most once every 60 seconds (stale-while-revalidate).
// The timestamp will only change after a revalidation cycle completes.
export const revalidate = 60;

export default async function PlanetsPage() {
	const data = await getPlanets();
	const renderedAt = new Date().toISOString();

	return (
		<>
			<Heading>Planets</Heading>
			<div className="mt-4">
				<StrategyBanner strategy="ISR" renderedAt={renderedAt} />
			</div>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{data.results.map((planet) => (
					<PlanetCard key={planet.url} planet={planet} />
				))}
			</div>
		</>
	);
}
