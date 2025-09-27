import './globals.css'
import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const poppins = Poppins({ 
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'Galgotias Tech Council | Innovate. Build. Lead.',
  description: 'Official website of Galgotias Tech Council - A hub for technical innovation, projects, and community building at Galgotias University.',
  keywords: 'Galgotias, Tech Council, Technology, Innovation, Projects, Clubs, Events, AI, Web Development, Robotics, Cybersecurity',
  authors: [{ name: 'Galgotias Tech Council' }],
  openGraph: {
    title: 'Galgotias Tech Council | Innovate. Build. Lead.',
    description: 'Official website of Galgotias Tech Council - A hub for technical innovation, projects, and community building.',
    url: 'https://galgotias-tech-council.vercel.app',
    siteName: 'Galgotias Tech Council',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Galgotias Tech Council',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Galgotias Tech Council | Innovate. Build. Lead.',
    description: 'Official website of Galgotias Tech Council - A hub for technical innovation, projects, and community building.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans bg-background text-textDefault">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}