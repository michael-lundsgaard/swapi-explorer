import './globals.css';

import { Navigation } from '@/components/organisms/Navigation';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'SWAPI Explorer',
	description: 'Learning Next.js rendering strategies',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en">
			<body className="min-h-screen bg-neutral-50">
				<Navigation />
				<main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
			</body>
		</html>
	);
}
