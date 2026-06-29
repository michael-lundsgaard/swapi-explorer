import { getIdFromUrl } from '@/lib/utils';
import type { Character } from '@/models/character';
import Link from 'next/link';

type CharacterCardProps = {
	character: Character;
};

export function CharacterCard({ character }: CharacterCardProps) {
	const id = getIdFromUrl(character.url);
	return (
		<Link
			href={`/characters/${id}`}
			className="block rounded-lg border border-neutral-200 bg-white p-4 hover:border-neutral-400 hover:shadow-sm transition-all"
		>
			<h3 className="font-semibold text-neutral-900">{character.name}</h3>
			<dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-neutral-600">
				<div>
					<dt className="text-xs text-neutral-400 uppercase tracking-wide">Birth year</dt>
					<dd>{character.birth_year}</dd>
				</div>
				<div>
					<dt className="text-xs text-neutral-400 uppercase tracking-wide">Gender</dt>
					<dd className="capitalize">{character.gender}</dd>
				</div>
				<div>
					<dt className="text-xs text-neutral-400 uppercase tracking-wide">Height</dt>
					<dd>{character.height !== 'unknown' ? `${character.height} cm` : 'Unknown'}</dd>
				</div>
				<div>
					<dt className="text-xs text-neutral-400 uppercase tracking-wide">Mass</dt>
					<dd>{character.mass !== 'unknown' ? `${character.mass} kg` : 'Unknown'}</dd>
				</div>
			</dl>
		</Link>
	);
}
