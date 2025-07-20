import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../styles/globals.css'
import dynamic from 'next/dynamic'

// Load CustomCursor with no SSR to avoid hydration issues
const CustomCursor = dynamic(() => import('../components/CustomCursor'), { 
  ssr: false 
})

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Ankur Prasad Photography',
  description: 'Interactive photography portfolio showcasing global landscapes',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CustomCursor />
        {children}
      </body>
    </html>
  )
}