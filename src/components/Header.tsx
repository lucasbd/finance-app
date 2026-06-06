import {
  LogOut,
  Wallet,
  Menu,
} from 'lucide-react'

import { useAuth } from '../contexts/AuthContext'

type Props = {
  setSidebarOpen: React.Dispatch<
    React.SetStateAction<boolean>
  >

  children?: React.ReactNode
}

export function Header({
  setSidebarOpen,
  children,
}: Props) {

  const {
    user,
    signOut,
  } = useAuth()

  async function handleLogout() {
    await signOut()
  }

  return (
    <header className="border-b border-zinc-200 bg-white/80 backdrop-blur">
      <div className="flex items-center justify-between px-8 py-2">

        <div className="flex items-center gap-4">

          <button
            onClick={() =>
              setSidebarOpen(true)
            }
            className="rounded-xl p-2 transition hover:bg-zinc-100"
          >
            <Menu size={24} />
          </button>

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-violet-400 text-white shadow-lg shadow-violet-500/20">
            <Wallet size={28} />
          </div>

          <div className="flex items-center gap-6">

            <div>

              <h1 className="text-3xl font-bold text-zinc-900">
                Finance-app
              </h1>

              <p className="text-sm text-zinc-500">
                Olá,{' '}
                {
                  user?.user_metadata
                    ?.full_name
                }
              </p>

            </div>

            {children}

          </div>

        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900"
        >
          <LogOut size={18} />

          Sair
        </button>

      </div>
    </header>
  )
}