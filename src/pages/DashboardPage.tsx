import {
  useState,
  useEffect,
} from 'react'

import {
  Wallet,
  TrendingUp,
  TrendingDown,
} from 'lucide-react'

import { MainLayout } from '../layouts/MainLayout'

import { SummaryCard } from '../components/dashboard/SummaryCard'

import { TransactionForm } from '../components/dashboard/TransactionForm'

import { TransactionList } from '../components/dashboard/TransactionList'

import { ExpenseCategoryChart } from '../components/charts/ExpenseCategoryChart'

import { useDashboardSummary } from '../hooks/useDashboardSummary'

import { useExpenseCharts } from '../hooks/useExpenseCharts'

import { MonthlyChart }
  from '../components/charts/MonthlyChart'

import { useMonthlyChart }
  from '../hooks/useMonthlyChart'

import { ExpenseCategoryTable }
  from '../components/dashboard/ExpenseCategoryTable'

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

export function DashboardPage() {

  const [
    refreshTrigger,
    setRefreshTrigger,
  ] = useState(0)

  const [
    showValues,
    setShowValues,
  ] = useState(false)

  const [
    selectedYear,
    setSelectedYear,
  ] = useState(new Date().getFullYear())

  const [
  analyticsViewMode,
  setAnalyticsViewMode,
] = useState<'all' | 'month'>(
  'all'
)

const [
  analyticsSelectedYear,
  setAnalyticsSelectedYear,
] = useState(
  new Date().getFullYear()
)

const [
  analyticsSelectedMonth,
  setAnalyticsSelectedMonth,
] = useState('')

  const {
  data: monthlyData,
  availableYears:
    availableChartYears,
} = useMonthlyChart(
    refreshTrigger,
    selectedYear
  )



const {
  categories,
  subcategories,
  availableYears,
  availableMonths,
} = useExpenseCharts(
  refreshTrigger,
  analyticsViewMode,
  analyticsSelectedYear,
  analyticsSelectedMonth
)

useEffect(() => {

  if (
    availableChartYears.length > 0 &&
    !availableChartYears.includes(
      selectedYear
    )
  ) {

    setSelectedYear(
      availableChartYears[0]
    )

  }

}, [
  availableChartYears,
  selectedYear,
])

useEffect(() => {

  if (
    availableMonths.length > 0 &&
    !availableMonths.includes(
      analyticsSelectedMonth
    )
  ) {

    setAnalyticsSelectedMonth(
      availableMonths[0]
    )

  }

}, [
  availableMonths,
  analyticsSelectedMonth,
])

  const {
    income,
    expense,
    total,
  } = useDashboardSummary(
    refreshTrigger
  )



  function handleRefresh() {
    setRefreshTrigger(
      (prev) => prev + 1
    )
  }

  return (
    <MainLayout>

      <div className="grid gap-6 md:grid-cols-4">
        <SummaryCard
          title="Saldo Bancário"
          value={formatBRL(0)}
          icon={Wallet}
          color="text-violet-500"
          editable
          showValues={showValues}
          setShowValues={setShowValues}

        />

        <SummaryCard
          title="Receitas"
          value={formatBRL(income)}
          icon={TrendingUp}
          color="text-emerald-500"
          showValues={showValues}
          setShowValues={setShowValues}
        />

        <SummaryCard
          title="Despesas"
          value={formatBRL(expense)}
          icon={TrendingDown}
          color="text-red-500"
          showValues={showValues}
          setShowValues={setShowValues}
        />

        <SummaryCard
          title="Saldo Total"
          value={formatBRL(total)}
          icon={Wallet}
          highlight
          showValues={showValues}
          setShowValues={setShowValues}
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <ExpenseCategoryChart
  title="Divisão 50/30/20"
  data={categories}

  viewMode={
    analyticsViewMode
  }

  setViewMode={
    setAnalyticsViewMode
  }

  selectedYear={
    analyticsSelectedYear
  }

  setSelectedYear={
    setAnalyticsSelectedYear
  }

  selectedMonth={
    analyticsSelectedMonth
  }

  setSelectedMonth={
    setAnalyticsSelectedMonth
  }

 availableYears={
  availableChartYears
}

  availableMonths={
    availableMonths
  }
/>

        <ExpenseCategoryChart
  title="Despesas por Categoria"
  data={subcategories}

  viewMode={
    analyticsViewMode
  }

  setViewMode={
    setAnalyticsViewMode
  }

  selectedYear={
    analyticsSelectedYear
  }

  setSelectedYear={
    setAnalyticsSelectedYear
  }

  selectedMonth={
    analyticsSelectedMonth
  }

  setSelectedMonth={
    setAnalyticsSelectedMonth
  }

  availableYears={
    availableYears
  }

  availableMonths={
    availableMonths
  }
/>
</div>
      <div className="mt-8 min-w-0">
        <MonthlyChart
          data={monthlyData}
          selectedYear={
            selectedYear
          }
          setSelectedYear={
            setSelectedYear
          }
          availableYears={
            availableYears
          }
        />
      </div>

      <div className="mt-8 min-w-0">
        <ExpenseCategoryTable />
      </div>

      <div id="transacoes" className="mt-8 grid gap-6 lg:grid-cols-2">
        <TransactionForm
          onTransactionCreated={
            handleRefresh
          }
        />

        <TransactionList
          refreshTrigger={
            refreshTrigger
          }
          onTransactionDeleted={
            handleRefresh
          }
        />
      </div>
    </MainLayout>
  )
}