import { getPeople } from '@/api/swapi';
import { Heading } from '@/components/atoms/Heading';
import { StrategyBanner } from '@/components/atoms/StrategyBanner';
import { CharacterCard } from '@/components/molecules/CharacterCard';

// force-dynamic: Next.js renders this page on the server for every request.
// The timestamp will change on each reload, proving it is never cached.
export const dynamic = 'force-dynamic';

export default async function CharactersPage() {
	const data = await getPeople();
	const renderedAt = new Date().toISOString();

	return (
		<>
			<Heading>Characters</Heading>
			<div className="mt-4">
				<StrategyBanner strategy="SSR" renderedAt={renderedAt} />
			</div>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{data.results.map((character) => (
					<CharacterCard key={character.url} character={character} />
				))}
			</div>
		</>
	);
}
