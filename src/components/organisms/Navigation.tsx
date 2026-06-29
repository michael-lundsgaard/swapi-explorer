import Link from 'next/link';

const navLinks = [
	{ href: '/films', label: 'Films', badge: 'SSG', badgeColor: 'bg-green-100 text-green-800' },
	{ href: '/characters', label: 'Characters', badge: 'SSR', badgeColor: 'bg-blue-100 text-blue-800' },
	{ href: '/planets', label: 'Planets', badge: 'ISR', badgeColor: 'bg-amber-100 text-amber-800' },
	{ href: '/search', label: 'Search', badge: 'CSR', badgeColor: 'bg-purple-100 text-purple-800' },
];

export function Navigation() {
	return (
		<header className="border-b border-neutral-200 bg-white">
			<nav className="mx-auto max-w-5xl flex items-center gap-2 px-4 py-3">
				<Link href="/" className="font-bold text-neutral-900 text-lg mr-4 shrink-0">
					SWAPI Explorer
				</Link>
				<div className="flex items-center gap-1 flex-wrap">
					{navLinks.map(({ href, label, badge, badgeColor }) => (
						<Link
							key={href}
							href={href}
							className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 transition-colors"
						>
							{label}
							<span className={`rounded px-1.5 py-0.5 text-xs font-medium ${badgeColor}`}>{badge}</span>
						</Link>
					))}
				</div>
			</nav>
		</header>
	);
}
