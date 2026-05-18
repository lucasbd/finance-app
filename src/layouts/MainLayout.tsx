import { useState } from 'react'

import { Sidebar } from '../components/Sidebar'
import { Header } from '../components/Header'

type Props = {
  children: React.ReactNode
}

export function MainLayout({
  children,
}: Props) {
  const [sidebarOpen, setSidebarOpen] =
    useState(false)

  return (
    <div className="min-h-screen bg-zinc-100">
      <Sidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />

      <div className="flex min-h-screen flex-col">
        <Header
          setSidebarOpen={setSidebarOpen}
        />

        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  )
}