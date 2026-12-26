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

import {
  getCategories,
} from '../../services/categories'

type Transaction = {
  id: string

  type: 'income' | 'expense'

  title: string

  amount: number

  transaction_date: string

  category: string

  subcategory: string | null

  is_credit_card: boolean
}

type Props = {
  refreshTrigger: number

  onTransactionDeleted: () => void
}

export function TransactionList({
  refreshTrigger,
  onTransactionDeleted,
}: Props) {
  const [transactions, setTransactions] =
    useState<Transaction[]>([])

  function formatDate(
    date: string
  ) {
    const [
      year,
      month,
      day,
    ] = date.split('-')

    return `${day}/${month}/${year}`
  }

  const [filter, setFilter] =
    useState<
      'all' |
      'income' |
      'expense'
    >('all')

  const [viewMode, setViewMode] =
    useState<'all' | 'month'>(
      'all'
    )

  const [
    selectedYear,
    setSelectedYear,
  ] = useState('')

  const [
    selectedMonth,
    setSelectedMonth,
  ] = useState('all')

  const [categories, setCategories] =
    useState<any[]>([])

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

  useEffect(() => {
    async function loadCategories() {
      try {
        const data =
          await getCategories()

        setCategories(data)
      } catch (error) {
        console.error(error)
      }
    }

    loadCategories()
  }, [])

  async function handleDelete(
    id: string
  ) {
    try {
      await deleteTransaction(id)
      onTransactionDeleted()
      loadTransactions()
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    loadTransactions()
  }, [refreshTrigger])

  const availableMonths = [
    ...new Set(
      transactions
        .filter(
          (transaction) => {

            if (
              !transaction.transaction_date
            ) {
              return false
            }

            const year =
              transaction.transaction_date
                .split('-')[0]

            return (
              year === selectedYear
            )
          }
        )
        .map(
          (transaction) =>
            transaction.transaction_date
              .split('-')[1]
        )
    ),
  ].sort(
    (a, b) =>
      Number(b) - Number(a)
  )

  const availableYears = [
    ...new Set(
      transactions
        .filter(
          (transaction) =>
            transaction.transaction_date
        )
        .map(
          (transaction) =>
            transaction.transaction_date
              .split('-')[0]
        )
    ),
  ].sort(
    (a, b) =>
      Number(b) - Number(a)
  )

  useEffect(() => {

    if (
      availableYears.length > 0 &&
      !selectedYear
    ) {
      setSelectedYear(
        availableYears[0]
      )
    }

  }, [
    availableYears,
    selectedYear,
  ])

  useEffect(() => {

    if (
      viewMode === 'month' &&
      selectedMonth === 'all' &&
      availableMonths.length > 0
    ) {

      setSelectedMonth(
        availableMonths[0]
      )
    }

  }, [viewMode])

  function getCategoryLabel(
    value: string
  ) {
    const category =
      categories.find(
        (item) =>
          item.value === value
      )

    return (
      category?.label || value
    )
  }

    // Se o mês escolhido não existe no ano selecionado,
    // usa o mais recente daquele ano
    const activeMonth =
      availableMonths.includes(selectedMonth)
        ? selectedMonth
        : (availableMonths[0] ?? 'all')

  const filteredTransactions =
    transactions.filter(
      (transaction) => {

        const matchesType =
          filter === 'all'
            ? true
            : transaction.type ===
            filter

        if (
          viewMode === 'all'
        ) {
          return matchesType
        }

        const [
          year,
          month,
        ] =
          transaction.transaction_date
            .split('-')

        const matchesYear =
          year === selectedYear

        const matchesMonth =
          activeMonth  === 'all'
            ? true
            : month === activeMonth 

        return (
          matchesType &&
          matchesYear &&
          matchesMonth
        )
      }
    )

  const monthlyBalance =
    filteredTransactions.reduce(
      (total, transaction) => {

        if (
          transaction.type ===
          'income'
        ) {
          return (
            total +
            Number(
              transaction.amount
            )
          )
        }

        return (
          total -
          Number(
            transaction.amount
          )
        )
      },
      0
    )

  const displayedTransactions =
    viewMode === 'all'
      ? [...filteredTransactions]
        .sort(
          (a, b) =>
            b.transaction_date.localeCompare(
              a.transaction_date
            )
        )
        .slice(0, 10)
      : filteredTransactions

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <div className="mb-6 space-y-4">
        <h2 className="text-2xl font-bold">
          Histórico
          {
            viewMode === 'month' && (
              <p
                className={`mt-1 text-sm font-semibold ${monthlyBalance >= 0
                    ? 'text-violet-600'
                    : 'text-red-500'
                  }`}
              >
                Saldo mensal:{' '}
                {monthlyBalance.toLocaleString(
                  'pt-BR',
                  {
                    style: 'currency',
                    currency: 'BRL',
                  }
                )}
              </p>
            )
          }
        </h2>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="flex flex-wrap rounded-2xl bg-zinc-100 p-1">
            <button
              onClick={() =>
                setViewMode('all')
              }
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${viewMode === 'all'
                  ? 'bg-white shadow'
                  : 'text-zinc-500'
                }`}
            >
              Geral
            </button>

            <button
              onClick={() =>
                setViewMode('month')
              }
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${viewMode === 'month'
                  ? 'bg-white shadow'
                  : 'text-zinc-500'
                }`}
            >
              Por mês
            </button>
          </div>

          {viewMode === 'month' && (

            <div className="flex flex-col gap-3 sm:flex-row">

              <select
                value={selectedYear}
                onChange={(e) =>
                  setSelectedYear(
                    e.target.value
                  )
                }
                className="h-11 w-full rounded-2xl border border-zinc-200 bg-white px-4 text-sm font-medium shadow-sm outline-none transition focus:border-zinc-300 sm:w-auto"
              >
                {availableYears.map(
                  (year) => (
                    <option
                      key={year}
                      value={year}
                    >
                      {year}
                    </option>
                  )
                )}
              </select>

              <select
                value={activeMonth}
                onChange={(e) =>
                  setSelectedMonth(
                    e.target.value
                  )
                }
                className="h-11 w-full rounded-2xl border border-zinc-200 bg-white px-4 text-sm font-medium shadow-sm outline-none transition focus:border-zinc-300 sm:w-auto"
              >



                {availableMonths.map(
                  (month) => {

                    const formatted =
                      new Date(
                        2000,
                        Number(month) - 1
                      ).toLocaleDateString(
                        'pt-BR',
                        {
                          month: 'long',
                        }
                      )

                    return (
                      <option
                        key={month}
                        value={month}
                      >
                        {formatted}
                      </option>
                    )
                  }
                )}

              </select>

            </div>
          )}

<div className="flex flex-wrap rounded-2xl bg-zinc-100 p-1">
          <button
            onClick={() =>
              setFilter('all')
            }
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${filter === 'all'
                ? 'bg-white shadow'
                : 'text-zinc-500'
              }`}
          >
            Todas
          </button>

          <button
            onClick={() =>
              setFilter('income')
            }
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${filter === 'income'
                ? 'bg-white text-emerald-600 shadow'
                : 'text-zinc-500'
              }`}
          >
            Receitas
          </button>

          <button
            onClick={() =>
              setFilter('expense')
            }
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${filter === 'expense'
                ? 'bg-white text-red-500 shadow'
                : 'text-zinc-500'
              }`}
          >
            Despesas
          </button>
        </div>

        </div>

        
      </div>

      <div className="space-y-4">
        {displayedTransactions.map(
          (transaction) => (
            <div
              key={transaction.id}
              className=" flex flex-col gap-4 rounded-2xl border border-zinc-100 p-4 transition hover:bg-zinc-50 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${transaction.type ===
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

                  <h3>
                    {transaction.title}
                  </h3>

                  <p className="text-sm text-zinc-500">
                    {transaction.type ===
                      'income'
                      ? `${getCategoryLabel(
                        transaction.category
                      )} · ${formatDate(
                        transaction.transaction_date
                      )}`
                      : `${transaction.is_credit_card
                        ? '💳 '
                        : ''
                      }${getCategoryLabel(
                        transaction.category
                      )}${transaction.subcategory
                        ? ` · ${getCategoryLabel(
                          transaction.subcategory
                        )}`
                        : ''
                      } · ${formatDate(
                        transaction.transaction_date
                      )}`}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span
                  className={`font-semibold ${transaction.type ===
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