import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Civil Industrial Security Services (CISS) Kanpur',
    short_name: 'CISS Kanpur',
    description: 'PSARA-licensed security guard agency in Kanpur.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f6f6f3',
    theme_color: '#f6f6f3',
    lang: 'en-IN',
    icons: [
      { src: '/icon.png', sizes: '512x512', type: 'image/png' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
