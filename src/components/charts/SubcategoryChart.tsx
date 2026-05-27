import {
  useEffect,
  useState,
} from 'react'

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts'

type Transaction = {
  type: string
  amount: number
  category: string
  subcategory: string
  transaction_date: string
}

type Props = {
  title: string
  transactions: Transaction[]
}

const COLORS = [
  'oklch(0.71 0.22 180)',
  'oklch(0.68 0.23 20)',
  'oklch(0.72 0.22 280)',
  'oklch(0.74 0.22 80)',
  'oklch(0.69 0.22 220)',
  'oklch(0.70 0.24 40)',
  'oklch(0.68 0.22 320)',
  'oklch(0.72 0.22 140)',
  'oklch(0.67 0.20 200)',
  'oklch(0.71 0.24 340)',

  'oklch(0.70 0.20 100)',
  'oklch(0.68 0.24 260)',
  'oklch(0.74 0.22 360)',
  'oklch(0.69 0.20 160)',
  'oklch(0.72 0.23 60)',
  'oklch(0.70 0.23 300)',
  'oklch(0.68 0.21 120)',
  'oklch(0.71 0.22 180)',
  'oklch(0.72 0.22 240)',
  'oklch(0.74 0.17 145)',

  'oklch(0.60 0.18 30)',
  'oklch(0.76 0.15 315)',
  'oklch(0.62 0.18 90)',
  'oklch(0.74 0.14 225)',
  'oklch(0.64 0.18 150)',
  'oklch(0.78 0.14 45)',
  'oklch(0.66 0.18 210)',
  'oklch(0.76 0.15 135)',
]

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

function CustomTooltip({
  active,
  payload,
}: any) {

  if (
    active &&
    payload &&
    payload.length
  ) {

    const item =
      payload[0]

    const value =
      Number(item.value)

    const total =
      item.payload.total

    const percent =
      (
        (value / total) *
        100
      ).toFixed(1)

    return (
      <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-xl">

        <p className="text-sm text-zinc-500">
          {item.name}
        </p>

        <p className="mt-1 text-base font-semibold text-zinc-900">
          {formatBRL(value)}
        </p>

        <p className="text-sm text-zinc-500">
          {percent}%
        </p>

      </div>
    )
  }

  return null
}

export function SubcategoryChart({
  title,
  transactions,
}: Props) {

  const [
  viewMode,
  setViewMode,
] = useState<
  'all' | 'month'
>('all')

const [
  selectedYear,
  setSelectedYear,
] = useState('')

const [
  selectedMonth,
  setSelectedMonth,
] = useState('')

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
    Number(b) -
    Number(a)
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

const availableMonths = [
  ...new Set(
    transactions
  .filter(
    (transaction) => {

      if (
        transaction.type !==
        'expense'
      ) {
        return false
      }

      if (
        !transaction.transaction_date
      ) {
        return false
      }

      const [
        year,
      ] =
        transaction.transaction_date
          .split('-')

      return (
        year ===
        selectedYear
      )
    }
  )
      .map(
        (transaction) =>
          transaction.transaction_date
            .split('-')[1]
      )
  ),
]

.sort(
  (a, b) =>
    Number(b) -
    Number(a)
)

useEffect(() => {

  if (
    viewMode === 'month' &&
    availableMonths.length > 0 &&
    !selectedMonth
  ) {

    setSelectedMonth(
      availableMonths[0]
    )

  }

}, [
  viewMode,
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

      if (
        !transaction.transaction_date
      ) {
        return false
      }

      const [
        year,
        month,
      ] =
        transaction.transaction_date
          .split('-')

      return (
        year ===
          selectedYear &&
        month ===
          selectedMonth
      )
    }
  )

const groupedData =
  filteredTransactions.reduce(
    (acc, transaction) => {

      const key =
        transaction.subcategory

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

const chartData =
  Object.entries(
    groupedData
  ).map(
    ([name, value]) => ({
      name,
      value,
    })
  )

const total =
  chartData.reduce(
    (sum, item) =>
      sum + item.value,
    0
  )

const finalData =
  chartData.map(
    (item) => ({
      ...item,
      total,
    })
  )

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">

     <div className="flex flex-wrap items-center justify-between gap-3">

  <h2 className="text-[17px] font-semibold text-zinc-900">
    {title}
  </h2>

  <div className="flex flex-wrap items-center gap-3">

    <div className="flex overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">

      <button
        onClick={() =>
          setViewMode('all')
        }
        className={`px-4 py-2 text-sm font-medium transition ${
          viewMode === 'all'
            ? 'bg-zinc-900 text-white'
            : 'text-zinc-600 hover:bg-zinc-100'
        }`}
      >
        Geral
      </button>

      <button
        onClick={() =>
          setViewMode('month')
        }
        className={`px-4 py-2 text-sm font-medium transition ${
          viewMode === 'month'
            ? 'bg-zinc-900 text-white'
            : 'text-zinc-600 hover:bg-zinc-100'
        }`}
      >
        Por mês
      </button>

    </div>

    {viewMode === 'month' && (
      <>

        <select
          value={selectedYear}
          onChange={(e) => {

  setSelectedYear(
    e.target.value
  )

  setSelectedMonth('')

}}
          className="h-11 rounded-2xl border border-zinc-200 bg-white px-4 text-sm font-medium shadow-sm outline-none"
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
          value={selectedMonth}
          onChange={(e) =>
            setSelectedMonth(
              e.target.value
            )
          }
          className="h-11 rounded-2xl border border-zinc-200 bg-white px-4 text-sm font-medium capitalize shadow-sm outline-none"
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

      </>
    )}

  </div>

</div>

    <div className="mt-4 min-w-0">

  <ResponsiveContainer
    width="100%"
    height={320}
  >
          <PieChart>

            <Pie
              data={finalData}
              dataKey="value"
              nameKey="name"
              outerRadius="80%"
              stroke="transparent"
              labelLine={false}
              isAnimationActive={false}
              label={({ percent }) =>
                (percent ?? 0) > 0.05
                  ? `${(
                      (percent ?? 0) * 100
                    ).toFixed(0)}%`
                  : ''
              }
            >

              {finalData.map(
                (
                  entry,
                  index
                ) => (
                  <Cell
                   key={`${entry.name}-${index}`}
                    fill={
                      COLORS[
                        index %
                          COLORS.length
                      ]
                    }
                  />
                )
              )}

            </Pie>

            <Tooltip
              content={
                <CustomTooltip />
              }
            />

            <Legend
              iconType="circle"
              wrapperStyle={{
                paddingTop: 10,
                fontSize: 13,
              }}
            />

          </PieChart>
        </ResponsiveContainer>

      </div>
    </div>
  )
}