import type { Film } from '@/models/film';

type FilmCardProps = {
	film: Film;
};

export function FilmCard({ film }: FilmCardProps) {
	return (
		<div className="rounded-lg border border-neutral-200 bg-white p-5">
			<div className="flex items-start justify-between gap-4">
				<div>
					<span className="text-xs font-medium text-neutral-400 uppercase tracking-wide">
						Episode {film.episode_id}
					</span>
					<h3 className="mt-0.5 font-semibold text-neutral-900 text-lg">{film.title}</h3>
				</div>
				<span className="shrink-0 text-sm text-neutral-500">{film.release_date}</span>
			</div>
			<dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-neutral-600">
				<div>
					<dt className="text-xs text-neutral-400 uppercase tracking-wide">Director</dt>
					<dd>{film.director}</dd>
				</div>
				<div>
					<dt className="text-xs text-neutral-400 uppercase tracking-wide">Producer</dt>
					<dd>{film.producer}</dd>
				</div>
			</dl>
			<p className="mt-3 text-sm text-neutral-500 italic line-clamp-3">
				{film.opening_crawl.replace(/\r\n/g, ' ').slice(0, 200)}&hellip;
			</p>
		</div>
	);
}
