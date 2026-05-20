import { Settings }
from 'lucide-react'

export function SystemSettings() {

  return (

    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">

      <div className="mb-4 flex items-center gap-3">

        <Settings className="h-5 w-5 text-zinc-500" />

        <h2 className="text-xl font-semibold text-zinc-900">
          Sistema
        </h2>

      </div>

      <p className="text-sm text-zinc-500">

        Em breve você poderá configurar categorias,
        preferências e opções do sistema.

      </p>

    </div>
  )
}