'use client'

import dynamic from 'next/dynamic'

// Use dynamic import with no SSR to avoid hydration issues with Three.js components
const PhotographyPortfolio = dynamic(() => import('@/components/PhotographyPortfolio'), { 
  ssr: false
})

export default function Home() {
  return <PhotographyPortfolio />
}