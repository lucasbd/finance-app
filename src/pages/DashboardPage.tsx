import {
  useState,
  useEffect,
} from 'react'

import { MainLayout } from '../layouts/MainLayout'

import { TransactionForm } from '../components/dashboard/TransactionForm'

import { TransactionList } from '../components/dashboard/TransactionList'

import { ExpenseCategoryChart } from '../components/charts/ExpenseCategoryChart'

import { BalanceHero }
  from '../components/dashboard/BalanceHero'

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
    <MainLayout

      headerContent={

        <BalanceHero
          total={total}
          showValues={showValues}
          setShowValues={setShowValues}
        />

      }

    >

      <div className="mt-2 grid gap-6 lg:grid-cols-2">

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