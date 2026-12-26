import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { supabase } from '../../services/supabase'

// Palavra que o usuário precisa digitar para liberar o botão
const PALAVRA_CONFIRMACAO = 'EXCLUIR'

export function DeleteAccount() {

  const navigate = useNavigate()

  const [confirmacao, setConfirmacao] =
    useState('')

  const [loading, setLoading] =
    useState(false)

  const liberado =
    confirmacao.trim() === PALAVRA_CONFIRMACAO

  async function handleDelete() {

    if (!liberado || loading) {
      return
    }

    try {

      setLoading(true)

      // O token do usuário logado vai junto, automaticamente
      const { error } =
        await supabase.functions.invoke(
          'delete-account'
        )

      if (error) {
        throw error
      }

      // A conta já não existe: limpa só a sessão local
      await supabase.auth.signOut({
        scope: 'local',
      })

      toast.success(
        'Conta excluída com sucesso.'
      )

      navigate('/', { replace: true })

    } catch {

      toast.error(
        'Não foi possível excluir a conta.'
      )

    } finally {

      setLoading(false)

    }

  }

  return (
    <div className="rounded-2xl border border-red-200 bg-white p-6 shadow-sm">

      <div className="mb-4 flex items-center gap-3">
        <Trash2 className="h-5 w-5 text-red-600" />
        <h2 className="text-xl font-semibold text-red-700">
          Zona de perigo
        </h2>
      </div>

      <p className="mb-4 text-sm text-zinc-600">
        Ao excluir a conta, seu acesso e todos os
        seus dados (transações, categorias e limites)
        são apagados de forma definitiva. Esta ação
        não pode ser desfeita.
      </p>

      <label
        htmlFor="confirmar-exclusao"
        className="mb-2 block text-sm font-medium text-zinc-700"
      >
        Digite {PALAVRA_CONFIRMACAO} para confirmar
      </label>

      <input
        id="confirmar-exclusao"
        type="text"
        value={confirmacao}
        onChange={(e) =>
          setConfirmacao(e.target.value)
        }
        autoComplete="off"
        className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-red-500"
      />

      <button
        type="button"
        onClick={handleDelete}
        disabled={!liberado || loading}
        className="mt-6 rounded-2xl bg-red-600 px-5 py-3 font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading
          ? 'Excluindo...'
          : 'Excluir minha conta'}
      </button>

    </div>
  )
}