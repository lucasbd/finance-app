import { Link }
  from 'react-router-dom'

import {
  LayoutDashboard,
  Download,
  Settings,
  BarChart3,
  Mail,
  X,
} from 'lucide-react'

import { useState }
  from 'react'

import {
  ContactModal,
}
  from './ContactModal'

import {
  APP_VERSION,
} from '../config/version'

type Props = {
  open: boolean

  setOpen: React.Dispatch<
    React.SetStateAction<boolean>
  >
}

export function Sidebar({
  open,
  setOpen,
}: Props) {

  const [
    showContactModal,
    setShowContactModal,
  ] = useState(false)


  return (
    <>
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${open
          ? 'opacity-100'
          : 'pointer-events-none opacity-0'
          }`}
      />

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col border-r border-zinc-200 bg-white transition-transform duration-300 ${open
          ? 'translate-x-0'
          : '-translate-x-full'
          }`}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 p-6">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900">
              Finança
            </h1>

            <p className="mt-1 text-sm text-zinc-500">
              Controle financeiro
            </p>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="rounded-xl p-2 transition hover:bg-zinc-100"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex-1 space-y-2 p-4">
          <Link
            to="/dashboard"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-3 rounded-2xl bg-violet-100 px-4 py-3 font-medium text-violet-700"
          >
            <LayoutDashboard size={20} />

            Dashboard
          </Link>

          <Link
            to="/reports"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-zinc-600 transition hover:bg-zinc-100"
          >
            <BarChart3 size={20} />

            Relatórios
          </Link>

          <Link
            to="/exports"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-zinc-600 transition hover:bg-zinc-100"
          >
            <Download size={20} />

            Exportações
          </Link>

          <Link
            to="/settings"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-zinc-600 transition hover:bg-zinc-100"
          >
            <Settings size={20} />

            Configurações
          </Link>

          <div className="my-4 border-t border-zinc-200" />

          <button
            type="button"
            onClick={() => {

              setOpen(false)

              setShowContactModal(
                true
              )

            }}
            className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-zinc-600 transition hover:bg-zinc-100 hover:text-violet-600"
          >
            <Mail size={20} />

            Contato
          </button>

        </nav>

        <div className="border-t border-zinc-200 p-4">
          <p className="text-center text-xs text-zinc-400">
            Finance App
          </p>

          <p className="mt-1 text-center text-xs font-medium text-zinc-500">
            {APP_VERSION}
          </p>
        </div>

      </aside>

      <ContactModal
        open={
          showContactModal
        }
        onClose={() =>
          setShowContactModal(
            false
          )
        }
      />
    </>
  )
}

