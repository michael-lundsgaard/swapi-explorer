const strategies = {
	SSR: {
		label: 'Server-Side Rendering (SSR)',
		color: 'bg-blue-50 border-blue-200 text-blue-900',
		badge: 'bg-blue-600 text-white',
		description:
			'This page is rendered on the server for every request. Data is always fresh, but each request incurs a server round-trip.',
	},
	SSG: {
		label: 'Static Site Generation (SSG)',
		color: 'bg-green-50 border-green-200 text-green-900',
		badge: 'bg-green-600 text-white',
		description:
			'This page is pre-rendered at build time and served as static HTML. Fastest delivery — ideal for content that rarely changes.',
	},
	ISR: {
		label: 'Incremental Static Regeneration (ISR)',
		color: 'bg-amber-50 border-amber-200 text-amber-900',
		badge: 'bg-amber-600 text-white',
		description:
			'This page is statically generated at build time, then re-generated in the background every 60 seconds. Balances speed and freshness.',
	},
	CSR: {
		label: 'Client-Side Rendering (CSR)',
		color: 'bg-purple-50 border-purple-200 text-purple-900',
		badge: 'bg-purple-600 text-white',
		description:
			'Data is fetched directly in the browser after the initial page load. Ideal for user-driven, interactive features.',
	},
} as const;

type Strategy = keyof typeof strategies;

type StrategyBannerProps = {
	strategy: Strategy;
	renderedAt?: string;
};

export function StrategyBanner({ strategy, renderedAt }: StrategyBannerProps) {
	const { label, color, badge, description } = strategies[strategy];
	return (
		<div className={`rounded-lg border p-4 mb-6 ${color}`}>
			<div className="flex items-start gap-3">
				<span className={`shrink-0 rounded px-2 py-0.5 text-xs font-bold uppercase tracking-wider ${badge}`}>
					{strategy}
				</span>
				<div>
					<p className="font-semibold">{label}</p>
					<p className="text-sm mt-0.5 opacity-75">{description}</p>
					{renderedAt && (
						<p className="text-xs mt-1 opacity-60">
							Page rendered at: <time dateTime={renderedAt}>{renderedAt}</time>
						</p>
					)}
				</div>
			</div>
		</div>
	);
}
