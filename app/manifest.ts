import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'After Hours',
    short_name: 'After Hours',
    description: 'A board game for two adults.',
    start_url: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#0c0c0d',
    theme_color: '#0c0c0d',
    icons: [192, 512].flatMap((size) =>
      (['any', 'maskable'] as const).map((purpose) => ({
        src: `/icons/${size}`,
        sizes: `${size}x${size}`,
        type: 'image/png',
        purpose,
      })),
    ),
  };
}
