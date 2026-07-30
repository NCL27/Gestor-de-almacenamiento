"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import dynamic from "next/dynamic"

const Sidebar = dynamic(() => import("@/components/sidebar"), { ssr: false })

export default function ClientWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const hideSidebar = pathname === "/"

  // Gateo de render: nada de SSR/rehidratación aquí hasta montar
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  return (
    <div className="flex min-h-screen" suppressHydrationWarning>
      {!hideSidebar && <Sidebar />}
      <main className="flex-1 p-6 bg-gray-50 dark:bg-zinc-900">
        {children}
      </main>
    </div>
  )
}
