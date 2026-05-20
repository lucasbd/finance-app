import {
  useEffect,
  useState,
} from 'react'

import {
  getTransactions,
} from '../../services/transactions'

import {
  CATEGORY_LABEL,
} from '../../lib/categories'

type Transaction = {
  id: string

  type: 'income' | 'expense'

  amount: number

  subcategory: string | null

  transaction_date: string
}

type Row = {
  category: string
  total: number
}

function formatBRL(
  value: number
) {
  return new Intl.NumberFormat(
    'pt-BR',
    {
      style: 'currency',
      currency: 'BRL',
    }
  ).format(value)
}

export function ExpenseCategoryTable() {

  const [
    transactions,
    setTransactions,
  ] = useState<Transaction[]>(
    []
  )

  const [viewMode, setViewMode] =
    useState<'all' | 'month'>(
      'all'
    )

  const [selectedMonth, setSelectedMonth] =
    useState('')

  useEffect(() => {

    async function loadData() {

      const data =
        await getTransactions()

      setTransactions(
        data as Transaction[]
      )
    }

    loadData()

  }, [])

  const availableMonths = [
    ...new Set(
      transactions.map(
        (transaction) => {

          const date =
            new Date(
              transaction.transaction_date
            )

          return `${date.getFullYear()}-${String(
            date.getMonth() + 1
          ).padStart(2, '0')}`
        }
      )
    ),
  ]

  useEffect(() => {

    if (
      availableMonths.length > 0 &&
      !selectedMonth
    ) {

      setSelectedMonth(
        availableMonths[0]
      )
    }

  }, [
    availableMonths,
    selectedMonth,
  ])

  const filteredTransactions =
    transactions.filter(
      (transaction) => {

        if (
          transaction.type !==
          'expense'
        ) {
          return false
        }

        if (
          viewMode === 'all'
        ) {
          return true
        }

        const date =
          new Date(
            transaction.transaction_date
          )

        const transactionMonth =
          `${date.getFullYear()}-${String(
            date.getMonth() + 1
          ).padStart(2, '0')}`

        return (
          transactionMonth ===
          selectedMonth
        )
      }
    )

  const grouped =
    filteredTransactions.reduce(
      (acc, transaction) => {

        const key =
          transaction.subcategory

        if (!key) {
          return acc
        }

        acc[key] =
          (acc[key] || 0) +
          Number(
            transaction.amount
          )

        return acc

      },
      {} as Record<
        string,
        number
      >
    )

  const rows: Row[] =
    Object.entries(grouped)
      .map(
        ([category, total]) => ({
          category,
          total,
        })
      )
      .sort(
        (a, b) =>
          b.total - a.total
      )

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">

      <div className="mb-6 flex items-center justify-between gap-4">

        <h2 className="text-2xl font-bold">
          Despesas por Categoria
        </h2>

        <div className="flex items-center gap-4">

          <div className="flex rounded-2xl bg-zinc-100 p-1">

            <button
              onClick={() =>
                setViewMode(
                  'all'
                )
              }
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                viewMode ===
                'all'
                  ? 'bg-white shadow'
                  : 'text-zinc-500'
              }`}
            >
              Geral
            </button>

            <button
              onClick={() =>
                setViewMode(
                  'month'
                )
              }
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                viewMode ===
                'month'
                  ? 'bg-white shadow'
                  : 'text-zinc-500'
              }`}
            >
              Por mês
            </button>

          </div>

          {viewMode ===
            'month' && (

            <select
              value={
                selectedMonth
              }
              onChange={(e) =>
                setSelectedMonth(
                  e.target.value
                )
              }
              className="h-11 rounded-2xl border border-zinc-200 bg-white px-4 text-sm font-medium capitalize shadow-sm outline-none"
            >

              {availableMonths.map(
                (month) => {

                  const [
                    year,
                    monthNumber,
                  ] =
                    month.split(
                      '-'
                    )

                  const formatted =
                    new Date(
                      Number(
                        year
                      ),
                      Number(
                        monthNumber
                      ) - 1
                    ).toLocaleDateString(
                      'pt-BR',
                      {
                        month:
                          'long',
                        year:
                          'numeric',
                      }
                    )

                  return (
                    <option
                      key={month}
                      value={month}
                    >
                      {
                        formatted
                      }
                    </option>
                  )
                }
              )}

            </select>
          )}

        </div>

      </div>

      <table className="w-full">

        <thead>

          <tr className="border-b border-zinc-200 text-left text-sm text-zinc-500">

            <th className="pb-3 font-medium">
              Categoria
            </th>

            <th className="pb-3 text-right font-medium">
              Total gasto
            </th>

          </tr>

        </thead>

        <tbody>

          {rows.map((row) => (

            <tr
              key={
                row.category
              }
              className="border-b border-zinc-100"
            >

              <td className="py-4 font-medium text-zinc-900">

                {CATEGORY_LABEL[
                  row.category as keyof typeof CATEGORY_LABEL
                ] ??
                  row.category}

              </td>

              <td className="py-4 text-right font-semibold text-zinc-900">

                {formatBRL(
                  row.total
                )}

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  )
}