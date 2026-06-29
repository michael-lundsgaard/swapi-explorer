/** Extracts the numeric ID from a SWAPI resource URL.
 * e.g. "https://swapi.dev/api/people/1/" → "1"
 */
export function getIdFromUrl(url: string): string {
	const segments = url.split('/').filter(Boolean);
	return segments[segments.length - 1];
}
