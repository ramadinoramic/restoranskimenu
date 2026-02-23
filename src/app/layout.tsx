import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MenuGen — AI Menu Generator za restorane',
  description: 'Automatski generiraj višejezične jelovnike (HR/EN/DE/IT), Wolt/Glovo opise, Instagram postove i QR digitalne menije.',
  keywords: 'menu generator, restoran, jelovnik, QR meni, AI, Wolt, Glovo, Hrvatska',
  openGraph: {
    title: 'MenuGen — AI Menu Generator',
    description: 'Kreiraj profesionalni meni za restoran u 2 minute.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hr">
      <body>{children}</body>
    </html>
  )
}
