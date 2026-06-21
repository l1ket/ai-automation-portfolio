export const dynamic = "force-static";

export function GET() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#09090b"/>
  <path d="M18 36c0-9.94 8.06-18 18-18h10v10H36a8 8 0 0 0 0 16h10v10H36c-9.94 0-18-8.06-18-18Z" fill="#a7f3d0"/>
  <circle cx="25" cy="25" r="4" fill="#38bdf8"/>
  <circle cx="44" cy="39" r="4" fill="#8b5cf6"/>
</svg>`;

  return new Response(svg, {
    headers: {
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Type": "image/svg+xml",
    },
  });
}
