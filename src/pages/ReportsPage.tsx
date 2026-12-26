import {
  TrendingUp,
  TrendingDown,
  Wallet,
  BarChart3,
  CheckCheck,
  Eraser,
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
  useDashboardSummary,
} from '../hooks/useDashboardSummary'

import {
  getTransactions,
} from '../services/transactions'

import {
  buildReportInsights,
} from '../lib/reports/reportInsights'

import {
  getCategoryLabel,
} from '../services/categoryHelpers'

import {
  getCategories,
  type Category,
} from '../services/categories'

import {
  ReportPeriodFilter,
} from '../components/reports/ReportPeriodFilter'

import {
  getPeriodDates,
} from '../services/reportPeriod'

import type {
  ReportPeriod,
} from '../services/reportPeriod'

import {
  getChartGrouping,
} from '../services/reportChartGrouping'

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

  const [
    period,
    setPeriod,
  ] = useState<
    ReportPeriod
  >('1y')

  const [
    customStartDate,
    setCustomStartDate,
  ] = useState('')

  const [
    customEndDate,
    setCustomEndDate,
  ] = useState('')

  const defaultPeriod =
    getPeriodDates(
      period
    )

  const startDate =
    period === 'custom'

      ? customStartDate

      : defaultPeriod.startDate

  const endDate =
    period === 'custom'

      ? customEndDate

      : defaultPeriod.endDate

  const grouping =
    getChartGrouping(
      startDate,
      endDate
    )

  const {
    income,
    expense,
    total,
  } = useDashboardSummary(
    0,
    startDate,
    endDate
  )

  const trendData =
    useReportsChart(
      startDate,
      endDate,
      grouping
    )

  const [
    reportTransactions,
    setReportTransactions,
  ] = useState<any[]>([])


  const [
    allTransactions,
    setAllTransactions,
  ] = useState<any[]>(
    []
  )


  const [
    initializedCategories,
    setInitializedCategories,
  ] = useState(
    false
  )

  const [
    userCategories,
    setUserCategories,
  ] = useState<Category[]>([])

  const categories =
    Object.keys(
      trendData[0] || {}
    ).filter(
      (
        key
      ) =>
        key !==
        'period'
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

    async function loadTransactions() {

      const transactions =
        await getTransactions()

      if (!transactions) {
        return
      }

      setAllTransactions(
        transactions
      )

      const loadedCategories =
        await getCategories()

      setUserCategories(
        loadedCategories
      )

      const filtered =
        transactions.filter(
          (transaction) =>

            transaction.transaction_date >=
            startDate &&

            transaction.transaction_date <=
            endDate
        )

      setReportTransactions(
        filtered
      )

    }

    loadTransactions()

  }, [startDate,
    endDate,
  ])

  useEffect(() => {

    if (
      categories.length > 0 &&
      !initializedCategories
    ) {

      setVisibleCategories(
        categories
      )

      setInitializedCategories(
        true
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

  function clearCategories() {

    setVisibleCategories(
      []
    )

  }

  function selectAllCategories() {

    setVisibleCategories(
      categories
    )

  }

  const categoryTotals =
    reportTransactions

      .filter(
        (transaction) =>
          transaction.type ===
          'expense'
      )

      .reduce(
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

  const analyticsRows =
    Object.entries(
      categoryTotals
    )

      .map(
        ([
          category,
          total,
        ]) => {

          const transactionsCount =
            reportTransactions.filter(
              (
                transaction
              ) =>

                transaction.type ===
                'expense' &&

                transaction.subcategory ===
                category
            ).length

          return {

            key:
              category,

            category:
              getCategoryLabel(
                userCategories,
                category
              ),

            average:
              transactionsCount > 0

                ? Number(
                  total
                ) /
                transactionsCount

                : 0,

            total:
              Number(
                total
              ),

          }

        }
      )

      .sort(
        (
          a,
          b
        ) =>
          b.total -
          a.total
      )

  // Só as 5 maiores aparecem na tabela.
  // O cálculo de participação usa TODAS as linhas.
  const topRows = analyticsRows.slice(0, 5)

    const reportInsights =
      buildReportInsights(
        allTransactions,
        (key) =>
          getCategoryLabel(
            userCategories,
            key
          )
      )

  const totalExpenses =
    analyticsRows.reduce(
      (
        sum,
        item
      ) =>

        sum +
        item.total,

      0
    )

  const topCategory =
    analyticsRows[0] || null


  const insights =

    topCategory && totalExpenses > 0

      ? [

        {
          title:
            'Maior subcategoria',

          description:

            `${topCategory.category} foi a principal subcategoria do período selecionado.`

        },

        {
          title:
            'Participação',

          description:

            `${(
              topCategory.total /
              totalExpenses *
              100
            ).toFixed(0)}% das despesas estão concentradas nela nesse período.`

        },

      ]

      : []


  return (
    <MainLayout>

      <div className="max-w-7xl">

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          <div>

            <h1 className="text-3xl font-bold text-zinc-900">
              Relatórios
            </h1>

            <p className="mt-2 text-zinc-500">
              Acompanhe tendências e evolução financeira
            </p>

            <div className="mt-4">

              <ReportPeriodFilter
                period={period}
                setPeriod={setPeriod}
              />

              {
                period === 'custom' && (

                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">

                    <input
                      type="date"
                      value={customStartDate}
                      onChange={(e) =>
                        setCustomStartDate(
                          e.target.value
                        )
                      }
                      className="h-11 rounded-2xl border border-zinc-200 bg-white px-4 shadow-sm"
                    />

                    <input
                      type="date"
                      value={customEndDate}
                      onChange={(e) =>
                        setCustomEndDate(
                          e.target.value
                        )
                      }
                      className="h-11 rounded-2xl border border-zinc-200 bg-white px-4 shadow-sm"
                    />

                  </div>

                )
              }

            </div>

          </div>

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
                    income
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
                    expense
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
                  Saldo do período
                </p>

                <h2 className="mt-2 text-2xl font-bold text-zinc-900">
                  {formatBRL(
                    total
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
        <div className="mt-6 grid gap-6 lg:grid-cols-2">

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">

            <h2 className="text-lg font-semibold text-zinc-900">
              Insights Financeiros
            </h2>

            <div className="mt-6">

              <div className="rounded-2xl bg-zinc-50 p-6">

                {/* Insight fixo */}

                <div>

                  <h3 className="text-lg font-semibold text-zinc-900">

                    {
                      reportInsights
                        .currentMonthTopCategory
                        .title
                    }

                  </h3>

                  <p className="mt-2 text-sm text-zinc-500 leading-6">

                    {
                      reportInsights
                        .currentMonthTopCategory
                        .description
                    }

                  </p>

                </div>

                {/* Demais insights */}

                <div className="mt-8">

                  {
                    insights.map(
                      (
                        insight,
                        index
                      ) => (

                        <div
                          key={
                            insight.title
                          }
                        >

                          {

                            index > 0 && (

                              <div className="mb-8 border-t border-zinc-200" />

                            )

                          }

                          <h3 className="pt-8 text-lg font-semibold text-zinc-900">

                            {
                              insight.title
                            }

                          </h3>

                          <p className="mt-2 text-sm leading-6 text-zinc-500">

                            {
                              insight.description
                            }

                          </p>

                        </div>

                      )
                    )
                  }

                </div>

              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">

            <h2 className="text-lg font-semibold text-zinc-900">
              Resumo Analítico
            </h2>

            <div className="space-y-4">

              <div className="grid grid-cols-3 border-b pb-2 text-sm font-semibold text-zinc-500">

                <span>
                  Categoria
                </span>

                <span className="text-right">
                  Média
                </span>

                <span className="text-right">
                  Total
                </span>

              </div>

              {topRows.map(
                (
                  item
                ) => (

                  <div
                    key={
                      item.category
                    }
                    className="grid grid-cols-3 text-sm"
                  >

                    <div className="flex items-center gap-2">

                      <div
                        className="h-3 w-3 rounded-full"
                        style={{
                          backgroundColor:
                            colorMap[
                            item.key
                              .toLowerCase()
                              .normalize(
                                'NFD'
                              )
                              .replace(
                                /[\u0300-\u036f]/g,
                                ''
                              )
                            ] || '#888',
                        }}
                      />

                      <span className="font-medium">

                        {item.category}

                      </span>

                    </div>

                    <span className="text-right">

                      {formatBRL(
                        item.average
                      )}

                    </span>

                    <span className="text-right font-semibold">

                      {formatBRL(
                        item.total
                      )}

                    </span>

                  </div>

                )
              )}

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

                    className={`rounded-full border px-3 py-1 text-sm font-medium transition ${active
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

            <div className="flex items-center gap-2">

              <button
                onClick={
                  selectAllCategories
                }
                title="Selecionar todas as categorias"
                className="
      flex
      h-8
      w-8
      items-center
      justify-center
      rounded-full
      border
      border-zinc-300
      text-zinc-500
      transition-all
      hover:border-violet-300
      hover:bg-violet-50
      hover:text-violet-700
    "
              >

                <CheckCheck
                  size={16}
                />

              </button>

              <button
                onClick={
                  clearCategories
                }
                title="Limpar seleção das categorias"
                className="
      flex
      h-8
      w-8
      items-center
      justify-center
      rounded-full
      border
      border-zinc-300
      text-zinc-500
      transition-all
      hover:border-rose-300
      hover:bg-rose-50
      hover:text-rose-700
    "
              >

                <Eraser
                  size={16}
                />

              </button>

            </div>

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
                  dataKey="period"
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
                              ?.period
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
                        'period'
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



      </div>

    </MainLayout>
  )
}