'use client'

import dynamic from 'next/dynamic'

// Use dynamic import with no SSR to avoid hydration issues with Three.js components
const PhotographyPortfolio = dynamic(() => import('@/components/PhotographyPortfolio'), { 
  ssr: false,
  loading: () => (
    <div className="h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="text-white text-xl">Loading experience...</div>
    </div>
  )
})

export default function Home() {
  return <PhotographyPortfolio />
}