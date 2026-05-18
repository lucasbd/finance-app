import { useState } from 'react'

import { toast } from 'sonner'

import { useAuth } from '../../contexts/AuthContext'

import {
  createTransaction,
} from '../../services/transactions'

import {
  INCOME_CATEGORIES,
  EXPENSE_CATEGORIES,
  EXPENSE_SUBCATEGORIES,
} from '../../lib/categories'

type Props = {
  onTransactionCreated: () => void
}

export function TransactionForm({
  onTransactionCreated,
}: Props) {
  const { user } = useAuth()

  const [type, setType] =
    useState<'income' | 'expense'>(
      'income'
    )

  const [title, setTitle] =
    useState('')

  const [amount, setAmount] =
    useState('')

  const [loading, setLoading] =
    useState(false)

  const [
    incomeCategory,
    setIncomeCategory,
  ] = useState('salary')

  const [
    primaryCategory,
    setPrimaryCategory,
  ] = useState('essencial')

const [transactionDate, setTransactionDate] =
  useState(
    new Date()
      .toISOString()
      .split('T')[0]
  )

  const [
    secondaryCategory,
    setSecondaryCategory,
  ] = useState('alimentacao')

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault()

    if (!user) return

    if (!title.trim()) {
      toast.error(
        'Informe uma descrição'
      )

      return
    }

    if (
      !amount ||
      Number(amount) <= 0
    ) {
      toast.error(
        'Informe um valor válido'
      )

      return
    }

    try {
      setLoading(true)

      await createTransaction({
        user_id: user.id,

        type,

        title,

        amount: Number(amount),

        category:
          type === 'income'
            ? incomeCategory
            : primaryCategory,

        subcategory:
          type === 'expense'
            ? secondaryCategory
            : null,

        transaction_date:
          transactionDate,

        is_installment: false,
      })

      setTitle('')
      setAmount('')

      toast.success(
        type === 'income'
          ? 'Receita adicionada'
          : 'Despesa adicionada'
      )
      onTransactionCreated()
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
        Nova Transação
      </h2>

      <div className="mb-6 flex rounded-2xl bg-zinc-100 p-1">
        <button
          type="button"
          onClick={() =>
            setType('income')
          }
          className={`flex-1 rounded-xl px-4 py-2 text-sm font-medium transition ${
            type === 'income'
              ? 'bg-white text-emerald-600 shadow'
              : 'text-zinc-500'
          }`}
        >
          Receita
        </button>

        <button
          type="button"
          onClick={() =>
            setType('expense')
          }
          className={`flex-1 rounded-xl px-4 py-2 text-sm font-medium transition ${
            type === 'expense'
              ? 'bg-white text-red-500 shadow'
              : 'text-zinc-500'
          }`}
        >
          Despesa
        </button>
      </div>

      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
  <div>
    <label className="mb-2 block text-sm font-medium text-zinc-700">
      Valor (R$)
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
    />
  </div>

  <div>
    <label className="mb-2 block text-sm font-medium text-zinc-700">
      Data
    </label>

    <input
      type="date"
      value={transactionDate}
      onChange={(e) =>
        setTransactionDate(
          e.target.value
        )
      }
      className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
    />
  </div>
</div>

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
            placeholder="Ex: Supermercado"
          />
        </div>

        {type === 'income' ? (
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-700">
              Categoria
            </label>

            <select
              value={incomeCategory}
              onChange={(e) =>
                setIncomeCategory(
                  e.target.value
                )
              }
              className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none transition focus:border-violet-500"
            >
              {INCOME_CATEGORIES.map(
                (category) => (
                  <option
                    key={
                      category.value
                    }
                    value={
                      category.value
                    }
                  >
                    {category.label}
                  </option>
                )
              )}
            </select>
          </div>
        ) : (
          <>
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-700">
                Categoria
              </label>

              <select
                value={
                  primaryCategory
                }
                onChange={(e) =>
                  setPrimaryCategory(
                    e.target.value
                  )
                }
                className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none transition focus:border-violet-500"
              >
                {EXPENSE_CATEGORIES.map(
                  (category) => (
                    <option
                      key={
                        category.value
                      }
                      value={
                        category.value
                      }
                    >
                      {category.label}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-700">
                Categoria secundária
              </label>

              <select
                value={
                  secondaryCategory
                }
                onChange={(e) =>
                  setSecondaryCategory(
                    e.target.value
                  )
                }
                className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none transition focus:border-violet-500"
              >
                {EXPENSE_SUBCATEGORIES.map(
                  (category) => (
                    <option
                      key={
                        category.value
                      }
                      value={
                        category.value
                      }
                    >
                      {category.label}
                    </option>
                  )
                )}
              </select>
            </div>
          </>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-2xl bg-violet-600 px-5 py-3 font-medium text-white transition hover:bg-violet-700 disabled:opacity-50"
        >
          {loading
            ? 'Salvando...'
            : 'Adicionar Transação'}
        </button>
      </div>
    </form>
  )
}