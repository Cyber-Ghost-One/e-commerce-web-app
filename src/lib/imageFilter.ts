// Generates a subtle, deterministic CSS filter per product so that products
// sharing a base photo still look visually distinct across the catalog.
export function getImageFilter(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  const hue = Math.abs(hash) % 40; // keep colors natural, avoid extreme shifts
  const saturate = 100 + (Math.abs(hash) % 25);
  return `hue-rotate(${hue}deg) saturate(${saturate}%)`;
}
