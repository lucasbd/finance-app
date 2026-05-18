import { useState } from 'react'
import { toast } from 'sonner'

import { useAuth } from '../../contexts/AuthContext'

import {
  createTransaction,
} from '../../services/transactions'

export function TransactionForm() {
  const { user } = useAuth()

  const [title, setTitle] =
    useState('')

  const [amount, setAmount] =
    useState('')

  const [loading, setLoading] =
    useState(false)

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault()

    if (!user) return

    try {
      setLoading(true)

      await createTransaction({
        user_id: user.id,

        type: 'income',

        title,

        amount: Number(amount),

        primary_category: 'Receita',

        secondary_category: 'Salário',

        transaction_date:
          new Date().toISOString(),

        is_installment: false,
      })

      setTitle('')
      setAmount('')

      toast.success(
  'Receita adicionada'
)
      
    } catch (error) {
      console.error(error)

      toast.error(
  'Erro ao criar transação'
)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white p-6 shadow-sm"
    >
      <h2 className="mb-6 text-2xl font-bold">
        Nova Receita
      </h2>

      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-700">
            Descrição
          </label>

          <input
            type="text"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
            placeholder="Ex: Salário"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-700">
            Valor
          </label>

          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
            className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
            placeholder="0,00"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-2xl bg-violet-600 px-5 py-3 font-medium text-white transition hover:bg-violet-700 disabled:opacity-50"
        >
          {loading
            ? 'Salvando...'
            : 'Adicionar Receita'}
        </button>
      </div>
    </form>
  )
}