import { useEffect, useMemo, useState }
from 'react'

import {
  Download,
  FileText,
} from 'lucide-react'

import { MainLayout }
from '../layouts/MainLayout'

import {
  getTransactions,
} from '../services/transactions'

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

const MONTHS = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
]

type Period =
  | 'month'
  | 'year'

type Kind =
  | 'all'
  | 'income'
  | 'expense'

type Transaction = {
  id: string

  title: string

  type: string

  amount: number

  category: string

  subcategory: string | null

  transaction_date: string

  created_at: string
}

function csvEscape(
  value: string
) {

  if (
    /[";\n]/.test(value)
  ) {

    return `"${value.replace(
      /"/g,
      '""'
    )}"`

  }

  return value
}

function generateCSV(
  rows: Transaction[]
) {

  const header = [
    'Data',
    'Tipo',
    'Título',
    'Categoria',
    'Subcategoria',
    'Valor',
  ]

  const lines = [
    header.join(';'),
  ]

  rows.forEach(
    (transaction) => {

      const formattedDate =
        transaction.transaction_date
          .split('-')
          .reverse()
          .join('/')

      lines.push(
        [
          formattedDate,

          transaction.type ===
          'income'
            ? 'Receita'
            : 'Despesa',

          transaction.title,

          transaction.category,

          transaction.subcategory ??
            '',

          Number(
            transaction.amount
          )
            .toFixed(2)
            .replace('.', ','),

        ]
          .map(
            (value) =>
              csvEscape(
                String(value)
              )
          )
          .join(';')
      )
    }
  )

  return (
    '\uFEFF' +
    lines.join('\n')
  )
}

function downloadCSV(
  filename: string,
  content: string
) {

  const blob =
    new Blob(
      [content],
      {
        type:
          'text/csv;charset=utf-8;',
      }
    )

  const url =
    URL.createObjectURL(
      blob
    )

  const link =
    document.createElement(
      'a'
    )

  link.href = url

  link.download =
    filename

  document.body.appendChild(
    link
  )

  link.click()

  document.body.removeChild(
    link
  )

  URL.revokeObjectURL(
    url
  )
}

export function ReportsPage() {

  const [
    transactions,
    setTransactions,
  ] = useState<
    Transaction[]
  >([])

  const [
    period,
    setPeriod,
  ] = useState<Period>(
    'month'
  )

  const [
    kind,
    setKind,
  ] = useState<Kind>(
    'all'
  )

  const [
    selectedYear,
    setSelectedYear,
  ] = useState('')

  const [
    selectedMonth,
    setSelectedMonth,
  ] = useState('')

  useEffect(() => {

    async function loadData() {

      const data =
        await getTransactions()

      setTransactions(
        data as Transaction[]
      )

      if (
        data.length > 0
      ) {

        const latest =
          data[0]
            .transaction_date

        const [
          year,
          month,
        ] =
          latest.split('-')

        setSelectedYear(
          year
        )

        setSelectedMonth(
          month
        )
      }
    }

    loadData()

  }, [])

  const availableYears =
    useMemo(() => {

      return [
        ...new Set(
          transactions.map(
            (
              transaction
            ) =>
              transaction.transaction_date
                .split(
                  '-'
                )[0]
          )
        ),
      ].sort(
        (a, b) =>
          Number(b) -
          Number(a)
      )

    }, [transactions])

  const filteredTransactions =
    useMemo(() => {

      return transactions
        .filter(
          (
            transaction
          ) => {

            const [
              year,
              month,
            ] =
              transaction.transaction_date
                .split(
                  '-'
                )

            const matchesYear =
              year ===
              selectedYear

            const matchesMonth =
              period ===
              'year'
                ? true
                : month ===
                  selectedMonth

            const matchesKind =
              kind ===
              'all'
                ? true
                : transaction.type ===
                  kind

            return (
              matchesYear &&
              matchesMonth &&
              matchesKind
            )
          }
        )

    }, [
      transactions,
      selectedYear,
      selectedMonth,
      period,
      kind,
    ])

  const totals =
    useMemo(() => {

      const income =
        filteredTransactions
          .filter(
            (
              transaction
            ) =>
              transaction.type ===
              'income'
          )
          .reduce(
            (
              sum,
              transaction
            ) =>
              sum +
              Number(
                transaction.amount
              ),
            0
          )

      const expense =
        filteredTransactions
          .filter(
            (
              transaction
            ) =>
              transaction.type ===
              'expense'
          )
          .reduce(
            (
              sum,
              transaction
            ) =>
              sum +
              Number(
                transaction.amount
              ),
            0
          )

      return {
        income,
        expense,

        balance:
          income -
          expense,
      }

    }, [
      filteredTransactions,
    ])

  function handleExport() {

    if (
      filteredTransactions.length ===
      0
    ) {

      alert(
        'Nenhuma transação encontrada.'
      )

      return
    }

    const csv =
      generateCSV(
        filteredTransactions
      )

    const filename =
      period === 'month'
        ? `relatorio_${selectedYear}_${selectedMonth}.csv`
        : `relatorio_${selectedYear}.csv`

    downloadCSV(
      filename,
      csv
    )
  }

  return (
    <MainLayout>

      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100">

            <FileText
              size={20}
              className="text-zinc-600"
            />

          </div>

          <div>

            <h1 className="text-3xl font-bold text-zinc-900">
              Relatórios
            </h1>

            <p className="mt-1 text-zinc-500">
              Exporte transações mensais ou anuais
            </p>

          </div>

        </div>

        <div className="mt-8 rounded-2xl border border-zinc-200 p-6">

          <h2 className="text-xl font-semibold text-zinc-900">
            Configurar exportação
          </h2>

          <p className="mt-1 text-sm text-zinc-500">
            Escolha o período e o tipo de transação.
          </p>

          <div className="mt-8 grid gap-8">

            <div>

              <p className="text-sm font-medium text-zinc-700">
                Período
              </p>

              <div className="mt-3 flex gap-6">

                <label className="flex items-center gap-2 text-sm">

                  <input
                    type="radio"
                    checked={
                      period ===
                      'month'
                    }
                    onChange={() =>
                      setPeriod(
                        'month'
                      )
                    }
                  />

                  Mensal

                </label>

                <label className="flex items-center gap-2 text-sm">

                  <input
                    type="radio"
                    checked={
                      period ===
                      'year'
                    }
                    onChange={() =>
                      setPeriod(
                        'year'
                      )
                    }
                  />

                  Anual

                </label>

              </div>

            </div>

            <div>

              <p className="text-sm font-medium text-zinc-700">
                Tipo
              </p>

              <div className="mt-3 flex flex-wrap gap-6">

                <label className="flex items-center gap-2 text-sm">

                  <input
                    type="radio"
                    checked={
                      kind ===
                      'all'
                    }
                    onChange={() =>
                      setKind(
                        'all'
                      )
                    }
                  />

                  Todas

                </label>

                <label className="flex items-center gap-2 text-sm">

                  <input
                    type="radio"
                    checked={
                      kind ===
                      'income'
                    }
                    onChange={() =>
                      setKind(
                        'income'
                      )
                    }
                  />

                  Somente receitas

                </label>

                <label className="flex items-center gap-2 text-sm">

                  <input
                    type="radio"
                    checked={
                      kind ===
                      'expense'
                    }
                    onChange={() =>
                      setKind(
                        'expense'
                      )
                    }
                  />

                  Somente despesas

                </label>

              </div>

            </div>

            <div className="grid gap-4 md:grid-cols-2">

              <div>

                <label className="text-sm font-medium text-zinc-700">
                  Ano
                </label>

                <select
                  value={
                    selectedYear
                  }
                  onChange={(
                    e
                  ) =>
                    setSelectedYear(
                      e.target
                        .value
                    )
                  }
                  className="mt-2 h-12 w-full rounded-2xl border border-zinc-200 bg-white px-4 shadow-sm outline-none"
                >

                  {availableYears.map(
                    (
                      year
                    ) => (
                      <option
                        key={
                          year
                        }
                        value={
                          year
                        }
                      >
                        {year}
                      </option>
                    )
                  )}

                </select>

              </div>

              {period ===
                'month' && (

                <div>

                  <label className="text-sm font-medium text-zinc-700">
                    Mês
                  </label>

                  <select
                    value={
                      selectedMonth
                    }
                    onChange={(
                      e
                    ) =>
                      setSelectedMonth(
                        e.target
                          .value
                      )
                    }
                    className="mt-2 h-12 w-full rounded-2xl border border-zinc-200 bg-white px-4 shadow-sm outline-none"
                  >

                    {MONTHS.map(
                      (
                        month,
                        index
                      ) => {

                        const value =
                          String(
                            index +
                              1
                          ).padStart(
                            2,
                            '0'
                          )

                        return (
                          <option
                            key={
                              value
                            }
                            value={
                              value
                            }
                          >
                            {month}
                          </option>
                        )
                      }
                    )}

                  </select>

                </div>

              )}

            </div>

            <div className="grid gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 md:grid-cols-4">

              <div>

                <p className="text-sm text-zinc-500">
                  Transações
                </p>

                <p className="mt-1 text-2xl font-bold text-zinc-900">
                  {
                    filteredTransactions.length
                  }
                </p>

              </div>

              <div>

                <p className="text-sm text-zinc-500">
                  Receitas
                </p>

                <p className="mt-1 text-2xl font-bold text-emerald-600">
                  {formatBRL(
                    totals.income
                  )}
                </p>

              </div>

              <div>

                <p className="text-sm text-zinc-500">
                  Despesas
                </p>

                <p className="mt-1 text-2xl font-bold text-red-600">
                  {formatBRL(
                    totals.expense
                  )}
                </p>

              </div>

              <div>

                <p className="text-sm text-zinc-500">
                  Saldo
                </p>

                <p className="mt-1 text-2xl font-bold text-zinc-900">
                  {formatBRL(
                    totals.balance
                  )}
                </p>

              </div>

            </div>

            <div className="flex justify-end">

              <button
                onClick={
                  handleExport
                }
                className="flex items-center gap-2 rounded-2xl bg-violet-600 px-5 py-3 font-medium text-white transition hover:bg-violet-700"
              >

                <Download
                  size={18}
                />

                Exportar CSV

              </button>

            </div>

          </div>

        </div>

      </div>

    </MainLayout>
  )
}