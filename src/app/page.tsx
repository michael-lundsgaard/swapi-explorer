import { Heading } from '@/components/atoms/Heading';
import Link from 'next/link';

const strategies = [
	{
		href: '/films',
		label: 'Films',
		strategy: 'SSG',
		strategyLabel: 'Static Site Generation',
		color: 'border-green-200 bg-green-50 hover:border-green-400',
		badge: 'bg-green-600 text-white',
		description:
			'Pre-rendered at build time. The Star Wars films are fetched once and served as static HTML — no server at request time.',
	},
	{
		href: '/characters',
		label: 'Characters',
		strategy: 'SSR',
		strategyLabel: 'Server-Side Rendering',
		color: 'border-blue-200 bg-blue-50 hover:border-blue-400',
		badge: 'bg-blue-600 text-white',
		description: 'Rendered fresh on the server for every request. Notice the timestamp change on each reload.',
	},
	{
		href: '/planets',
		label: 'Planets',
		strategy: 'ISR',
		strategyLabel: 'Incremental Static Regeneration',
		color: 'border-amber-200 bg-amber-50 hover:border-amber-400',
		badge: 'bg-amber-600 text-white',
		description:
			'Static pages that re-generate in the background every 60 seconds. The timestamp only updates after revalidation.',
	},
	{
		href: '/search',
		label: 'Search',
		strategy: 'CSR',
		strategyLabel: 'Client-Side Rendering',
		color: 'border-purple-200 bg-purple-50 hover:border-purple-400',
		badge: 'bg-purple-600 text-white',
		description: 'Data is fetched in the browser on demand. Type a name and watch React query the API client-side.',
	},
];

export default function HomePage() {
	return (
		<>
			<div className="mb-10">
				<Heading>SWAPI Explorer</Heading>
				<p className="mt-2 text-neutral-600 max-w-xl">
					A Next.js sandbox for exploring rendering strategies using the{' '}
					<a
						href="https://swapi.dev"
						className="underline hover:text-neutral-900"
						target="_blank"
						rel="noopener noreferrer"
					>
						Star Wars API
					</a>
					. Each section demonstrates a different rendering strategy.
				</p>
			</div>

			<div className="grid gap-4 sm:grid-cols-2">
				{strategies.map(({ href, label, strategy, strategyLabel, color, badge, description }) => (
					<Link
						key={href}
						href={href}
						className={`block rounded-xl border p-5 hover:shadow-md transition-all ${color}`}
					>
						<div className="flex items-center justify-between mb-2">
							<span className="font-semibold text-neutral-900 text-lg">{label}</span>
							<span className={`rounded px-2 py-0.5 text-xs font-bold uppercase tracking-wider ${badge}`}>
								{strategy}
							</span>
						</div>
						<p className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-1">
							{strategyLabel}
						</p>
						<p className="text-sm text-neutral-700">{description}</p>
					</Link>
				))}
			</div>

			<div className="mt-6 rounded-xl border border-neutral-200 bg-white p-5">
				<div className="flex items-center justify-between mb-2">
					<span className="font-semibold text-neutral-900 text-lg">Character Detail</span>
					<span className="rounded px-2 py-0.5 text-xs font-bold uppercase tracking-wider bg-green-600 text-white">
						SSG
					</span>
				</div>
				<p className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-1">
					SSG with generateStaticParams
				</p>
				<p className="text-sm text-neutral-700 mb-3">
					The first 10 characters are pre-built at build time via{' '}
					<code className="text-xs bg-neutral-100 px-1 py-0.5 rounded">generateStaticParams</code>. Any other
					ID is generated on demand and then cached.
				</p>
				<Link href="/characters/1" className="text-sm font-medium text-blue-600 hover:underline">
					View Luke Skywalker →
				</Link>
			</div>
		</>
	);
}
