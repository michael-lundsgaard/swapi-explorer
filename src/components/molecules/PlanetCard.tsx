import type { Planet } from '@/models/planet';

type PlanetCardProps = {
	planet: Planet;
};

function formatNumber(value: string): string {
	const n = Number(value);
	return isNaN(n) ? value : n.toLocaleString();
}

export function PlanetCard({ planet }: PlanetCardProps) {
	return (
		<div className="rounded-lg border border-neutral-200 bg-white p-4">
			<h3 className="font-semibold text-neutral-900">{planet.name}</h3>
			<dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-neutral-600">
				<div>
					<dt className="text-xs text-neutral-400 uppercase tracking-wide">Climate</dt>
					<dd className="capitalize">{planet.climate}</dd>
				</div>
				<div>
					<dt className="text-xs text-neutral-400 uppercase tracking-wide">Terrain</dt>
					<dd className="capitalize">{planet.terrain}</dd>
				</div>
				<div>
					<dt className="text-xs text-neutral-400 uppercase tracking-wide">Population</dt>
					<dd>{formatNumber(planet.population)}</dd>
				</div>
				<div>
					<dt className="text-xs text-neutral-400 uppercase tracking-wide">Diameter</dt>
					<dd>{planet.diameter !== 'unknown' ? `${formatNumber(planet.diameter)} km` : 'Unknown'}</dd>
				</div>
			</dl>
		</div>
	);
}
