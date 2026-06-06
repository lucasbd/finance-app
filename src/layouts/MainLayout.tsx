import { useState } from 'react'

import { Sidebar } from '../components/Sidebar'
import { Header } from '../components/Header'

type Props = {
  children: React.ReactNode

  headerContent?: React.ReactNode
}

export function MainLayout({
  children,
  headerContent,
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
>

  {headerContent}

</Header>

        <main className="flex-1 px-8 pb-8 pt-2">
          {children}
        </main>
      </div>
    </div>
  )
}