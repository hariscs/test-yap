import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/constants';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.name,
    short_name: 'YapPDF',
    description: SITE_CONFIG.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#F8FAFC',
    theme_color: '#545454',
    icons: [
      {
        src: '/yap-logo.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  };
}
