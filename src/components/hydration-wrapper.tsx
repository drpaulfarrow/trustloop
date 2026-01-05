'use client'

import { useEffect, useState } from 'react'

/**
 * Wrapper component that handles hydration mismatches caused by browser extensions
 * (like Bitdefender) that inject attributes before React hydrates.
 */
export function HydrationWrapper({ children }: { children: React.ReactNode }) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  return (
    <div suppressHydrationWarning>
      {isClient ? children : children}
    </div>
  )
}
