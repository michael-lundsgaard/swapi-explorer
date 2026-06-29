import { Heading } from '@/components/atoms/Heading';
import { StrategyBanner } from '@/components/atoms/StrategyBanner';
import { CharacterSearch } from './CharacterSearch';

export default function SearchPage() {
	return (
		<>
			<Heading>Character Search</Heading>
			<div className="mt-4">
				<StrategyBanner strategy="CSR" />
			</div>
			<CharacterSearch />
		</>
	);
}
