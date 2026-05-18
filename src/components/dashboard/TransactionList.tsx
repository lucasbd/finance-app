import { useEffect, useState } from 'react'

import {
  ArrowDownCircle,
  ArrowUpCircle,
  Trash2,
} from 'lucide-react'

import {
  deleteTransaction,
  getTransactions,
} from '../../services/transactions'

type Transaction = {
  id: string

  type: 'income' | 'expense'

  title: string

  amount: number

  transaction_date: string

  secondary_category: string
}

export function TransactionList() {
  const [transactions, setTransactions] =
    useState<Transaction[]>([])

  async function loadTransactions() {
    try {
      const data =
        await getTransactions()

      setTransactions(
        data as Transaction[]
      )
    } catch (error) {
      console.error(error)
    }
  }

  async function handleDelete(
    id: string
  ) {
    try {
      await deleteTransaction(id)

      loadTransactions()
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    loadTransactions()
  }, [])

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-2xl font-bold">
        Histórico
      </h2>

      <div className="space-y-4">
        {transactions.map(
          (transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between rounded-2xl border border-zinc-100 p-4 transition hover:bg-zinc-50"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${
                    transaction.type ===
                    'income'
                      ? 'bg-emerald-100 text-emerald-600'
                      : 'bg-red-100 text-red-600'
                  }`}
                >
                  {transaction.type ===
                  'income' ? (
                    <ArrowUpCircle
                      size={22}
                    />
                  ) : (
                    <ArrowDownCircle
                      size={22}
                    />
                  )}
                </div>

                <div>
                  <h3 className="font-medium text-zinc-900">
                    {
                      transaction.title
                    }
                  </h3>

                  <p className="text-sm text-zinc-500">
                    {
                      transaction.secondary_category
                    }
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span
                  className={`font-semibold ${
                    transaction.type ===
                    'income'
                      ? 'text-emerald-600'
                      : 'text-red-600'
                  }`}
                >
                  {transaction.type ===
                  'income'
                    ? '+'
                    : '-'}

                  {' '}
                  R${' '}
                  {Number(
                    transaction.amount
                  ).toFixed(2)}
                </span>

                <button
                  onClick={() =>
                    handleDelete(
                      transaction.id
                    )
                  }
                  className="text-zinc-400 transition hover:text-red-500"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          )
        )}

        {transactions.length ===
          0 && (
          <p className="text-zinc-500">
            Nenhuma transação
            encontrada.
          </p>
        )}
      </div>
    </div>
  )
}