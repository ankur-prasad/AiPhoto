'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function AIPage() {
  const router = useRouter()

  // Redirect to main page since AI is now integrated within the portfolio
  useEffect(() => {
    router.push('/')
  }, [router])

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
      <div className="text-white text-lg">Redirecting to main experience...</div>
    </div>
  )
}
