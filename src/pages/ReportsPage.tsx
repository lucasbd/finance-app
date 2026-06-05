import {
  TrendingUp,
  TrendingDown,
  Wallet,
  BarChart3,
} from 'lucide-react'

import {
  useEffect,
  useState,
} from 'react'

import { MainLayout }
from '../layouts/MainLayout'

import {
  useReportsChart,
} from '../hooks/useReportsChart'

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts'

const CHART_COLORS = [
  'oklch(0.68 0.22 25)',
  'oklch(0.65 0.22 280)',
  'oklch(0.72 0.18 180)',
  'oklch(0.70 0.20 330)',
  'oklch(0.74 0.17 145)',
  'oklch(0.78 0.18 70)',
  'oklch(0.62 0.24 250)',
  'oklch(0.60 0.18 20)',
  'oklch(0.76 0.15 120)',
  'oklch(0.72 0.19 200)',
  'oklch(0.66 0.21 340)',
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

export function ReportsPage() {

  const mockIncome =
    12450

  const mockExpense =
    8730

  const mockBalance =
    mockIncome -
    mockExpense

const [
  hoveredKey,
  setHoveredKey,
] = useState('')

const [
  hoveredValue,
  setHoveredValue,
] = useState<any>(
  null
)

const [
  visibleCategories,
  setVisibleCategories,
] = useState<string[]>([])

const trendData =
  useReportsChart()

const categories =
  Object.keys(
    trendData[0] || {}
  ).filter(
    (
      key
    ) =>
      key !==
      'month'
  )

const colorMap =
  categories.reduce(
    (
      acc,
      category,
      index
    ) => {

      acc[
        category
      ] =
        CHART_COLORS[
          index %
            CHART_COLORS.length
        ]

      return acc

    },

    {} as Record<
      string,
      string
    >
  )

useEffect(() => {

  if (
    categories.length > 0 &&
    visibleCategories.length === 0
  ) {

    setVisibleCategories(
      categories
    )

  }

}, [
  categories,
  visibleCategories,
])


function toggleCategory(
  category: string
) {

  setVisibleCategories(
    (prev) =>

      prev.includes(
        category
      )

        ? prev.filter(
            (item) =>
              item !==
              category
          )

        : [
            ...prev,
            category,
          ]
  )

}

  return (
    <MainLayout>

      <div className="max-w-7xl">

        <div className="mb-8">

          <h1 className="text-3xl font-bold text-zinc-900">
            Relatórios
          </h1>

          <p className="mt-2 text-zinc-500">
            Acompanhe tendências e evolução financeira
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-zinc-500">
                  Receitas
                </p>

                <h2 className="mt-2 text-2xl font-bold text-zinc-900">
                  {formatBRL(
                    mockIncome
                  )}
                </h2>

              </div>

              <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-600">

                <TrendingUp
                  size={24}
                />

              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-zinc-500">
                  Despesas
                </p>

                <h2 className="mt-2 text-2xl font-bold text-zinc-900">
                  {formatBRL(
                    mockExpense
                  )}
                </h2>

              </div>

              <div className="rounded-2xl bg-red-100 p-3 text-red-600">

                <TrendingDown
                  size={24}
                />

              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-zinc-500">
                  Saldo Total
                </p>

                <h2 className="mt-2 text-2xl font-bold text-zinc-900">
                  {formatBRL(
                    mockBalance
                  )}
                </h2>

              </div>

              <div className="rounded-2xl bg-violet-100 p-3 text-violet-600">

                <Wallet
                  size={24}
                />

              </div>

            </div>

          </div>

        </div>

        <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-xl font-semibold text-zinc-900">
                Evolução Financeira
              </h2>

              <p className="mt-1 text-sm text-zinc-500">
                Visualize tendências mensais das suas finanças
              </p>

            </div>

            <div className="rounded-2xl bg-violet-100 p-3 text-violet-600">

              <BarChart3
                size={24}
              />

            </div>

          </div>

<div className="mt-6 flex flex-wrap gap-2">

  {categories.map(
    (
      category,
       ) => {

         const active =
        visibleCategories.includes(
          category
        )

      return (
        <button
          key={category}

          onClick={() =>
            toggleCategory(
              category
            )
          }

          className={`rounded-full border px-3 py-1 text-sm font-medium transition ${
            active
              ? 'border-transparent text-white'
              : 'border-zinc-300 bg-white text-zinc-500'
          }`}

          style={
            active
              ? {
                  background:
  colorMap[
    category
  ],
                }
              : {}
          }
        >
          {category}
        </button>
      )

    }
  )}

</div>

         <div className="mt-8 h-[460px]">

  <ResponsiveContainer
    width="100%"
    height="100%"
  >

    <LineChart
      data={trendData}
      margin={{
        top: 20,
        right: 20,
        left: 0,
        bottom: 0,
      }}
    >

      

      <CartesianGrid
  strokeDasharray="3 3"
  vertical={false}
  stroke="#e4e4e7"
/>

      <XAxis
        dataKey="month"
        tick={{
          fontSize: 12,
        }}
      />

      <YAxis
        tick={{
          fontSize: 12,
        }}

        tickFormatter={(value) =>
          new Intl.NumberFormat(
            'pt-BR',
            {
              style: 'currency',
              currency: 'BRL',
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            }
          ).format(value)
        }
      />

      <Tooltip
  cursor={false}

  content={({ active }: any) => {

    if (
      !active ||
      !hoveredValue
    ) {
      return null
    }

    const value =
      hoveredValue.payload?.[
        hoveredKey
      ]

    if (
      value ===
      undefined
    ) {
      return null
    }

    return (
      <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-xl">

        <p className="text-sm text-zinc-500">
          {
            hoveredValue
              .payload
              ?.month
          }
        </p>

        <p
          className="mt-2 text-sm font-medium"
          style={{
            color:
              colorMap[
                hoveredKey
              ],
          }}
        >
          {hoveredKey}
        </p>

        <p
          className="mt-1 text-base font-semibold"
          style={{
            color:
              colorMap[
                hoveredKey
              ],
          }}
        >
          {new Intl.NumberFormat(
            'pt-BR',
            {
              style: 'currency',
              currency: 'BRL',
            }
          ).format(
            Number(
              value
            )
          )}
        </p>

      </div>
    )

  }}
/>

      <Legend />

      {
  Object.keys(
    trendData[0] || {}
  )
    .filter(
      (
        key
      ) =>
        key !==
        'month'
    )
    .filter(
  (
    key
  ) =>
    visibleCategories.includes(
      key
    )
)
.map(
      (
        key,
        ) => {

      return (
          <Line
            key={key}

            type="monotone"

            dataKey={key}

            name={key}

          stroke={
  colorMap[key]
}

            strokeWidth={3}

          onMouseOver={(
  data
) => {

  setHoveredKey(
    key
  )

  setHoveredValue(
    data
  )

}}

           dot={{
  r: 4,
  fill: '#fff',
  stroke:
    colorMap[key],
  strokeWidth: 2,
}}

           activeDot={{
  r: 6,
  fill:
    colorMap[key],
}}
          />
        )

      }
    )
}

    </LineChart>

  </ResponsiveContainer>

</div>

        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">

            <h2 className="text-lg font-semibold text-zinc-900">
              Insights Financeiros
            </h2>

            <div className="mt-6 space-y-4">

              <div className="rounded-2xl bg-zinc-50 p-4">

                <p className="text-sm font-medium text-zinc-700">
                  Alimentação aumentou
                </p>

                <p className="mt-1 text-sm text-zinc-500">
                  Seus gastos com alimentação aumentaram 18% este mês.
                </p>

              </div>

              <div className="rounded-2xl bg-zinc-50 p-4">

                <p className="text-sm font-medium text-zinc-700">
                  Transporte reduziu
                </p>

                <p className="mt-1 text-sm text-zinc-500">
                  Seus gastos com transporte diminuíram 6%.
                </p>

              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">

            <h2 className="text-lg font-semibold text-zinc-900">
              Resumo Analítico
            </h2>

            <div className="mt-6 space-y-5">

              <div className="flex items-center justify-between">

                <span className="text-sm text-zinc-500">
                  Maior categoria
                </span>

                <span className="font-medium text-zinc-900">
                  Alimentação
                </span>

              </div>

              <div className="flex items-center justify-between">

                <span className="text-sm text-zinc-500">
                  Média mensal
                </span>

                <span className="font-medium text-zinc-900">
                  {formatBRL(2450)}
                </span>

              </div>

              <div className="flex items-center justify-between">

                <span className="text-sm text-zinc-500">
                  Total anual
                </span>

                <span className="font-medium text-zinc-900">
                  {formatBRL(32780)}
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </MainLayout>
  )
}