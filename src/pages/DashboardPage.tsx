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

import { SubcategoryChart } from '../components/charts/SubcategoryChart'

import { useDashboardSummary } from '../hooks/useDashboardSummary'

import { MonthlyChart }
  from '../components/charts/MonthlyChart'

import { useMonthlyChart }
  from '../hooks/useMonthlyChart'

import { ExpenseCategoryTable }
  from '../components/dashboard/ExpenseCategoryTable'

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

export function DashboardPage() {

  const [
    refreshTrigger,
    setRefreshTrigger,
  ] = useState(0)

  const [
  transactions,
  setTransactions,
] = useState<any[]>([])

  const [
    showValues,
    setShowValues,
  ] = useState(false)

  const [
    selectedYear,
    setSelectedYear,
  ] = useState(new Date().getFullYear())

    const {
  data: monthlyData,
  availableYears:
    availableChartYears,
} = useMonthlyChart(
    refreshTrigger,
    selectedYear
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

  const {
    income,
    expense,
    total,
  } = useDashboardSummary(
    refreshTrigger
  )

useEffect(() => {

  async function loadTransactions() {

    const data =
      await getTransactions()

    setTransactions(
      data || []
    )

  }

  loadTransactions()

}, [refreshTrigger])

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

  <div className="min-w-0">
    <ExpenseCategoryChart
      title="Divisão 50/30/20"
      transactions={transactions}
    />
  </div>

  <div className="min-w-0">
    <SubcategoryChart
      title="Despesas por Categoria"
      transactions={transactions}
    />
  </div>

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
  availableChartYears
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