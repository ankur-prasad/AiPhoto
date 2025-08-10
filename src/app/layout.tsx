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
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `
            // Set loading class immediately to prevent purple flash
            document.documentElement.style.setProperty('--loading', 'true');
            if (typeof document !== 'undefined') {
              document.addEventListener('DOMContentLoaded', function() {
                document.body.classList.add('loading');
              });
            }
          `
        }} />
      </head>
      <body className={inter.className}>
        <CustomCursor />
        {children}
      </body>
    </html>
  )
}