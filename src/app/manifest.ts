import { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Sertap - Tapetes Personalizados',
    short_name: 'Sertap',
    description: 'Tapetes personalizados de qualidade em Fortaleza. Durabilidade de 2-3 anos, custo-benefício de ~R$0,20/dia.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0a0a',
    theme_color: '#dc2626',
    icons: [
      {
        src: '/assets/logo.jpeg',
        sizes: 'any',
        type: 'image/jpeg',
      },
    ],
  }
}
