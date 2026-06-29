import { getPeople, getPerson } from '@/api/swapi';
import { Heading } from '@/components/atoms/Heading';
import { StrategyBanner } from '@/components/atoms/StrategyBanner';
import { getIdFromUrl } from '@/lib/utils';
import { notFound } from 'next/navigation';

// Pre-generate the first page of characters (10) at build time.
// Any ID not listed here is generated on demand and then cached.
export async function generateStaticParams() {
	const data = await getPeople();
	return data.results.map((character) => ({
		id: getIdFromUrl(character.url),
	}));
}

export default async function CharacterPage({ params }: { params: Promise<{ id: string }> }) {
	const { id } = await params;

	const character = await getPerson(id).catch(() => null);
	if (!character) notFound();

	const renderedAt = new Date().toISOString();

	const details: [string, string][] = [
		['Birth year', character.birth_year],
		['Gender', character.gender],
		['Height', character.height !== 'unknown' ? `${character.height} cm` : 'Unknown'],
		['Mass', character.mass !== 'unknown' ? `${character.mass} kg` : 'Unknown'],
		['Hair color', character.hair_color],
		['Skin color', character.skin_color],
		['Eye color', character.eye_color],
		['Films', `${character.films.length} appearance${character.films.length !== 1 ? 's' : ''}`],
		['Vehicles', String(character.vehicles.length)],
		['Starships', String(character.starships.length)],
	];

	return (
		<>
			<Heading>{character.name}</Heading>
			<div className="mt-4">
				<StrategyBanner strategy="SSG" renderedAt={renderedAt} />
			</div>
			<div className="rounded-lg border border-neutral-200 bg-white p-6">
				<dl className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm sm:grid-cols-3">
					{details.map(([label, value]) => (
						<div key={label}>
							<dt className="text-xs text-neutral-400 uppercase tracking-wide">{label}</dt>
							<dd className="mt-0.5 font-medium text-neutral-900 capitalize">{value}</dd>
						</div>
					))}
				</dl>
			</div>
		</>
	);
}
