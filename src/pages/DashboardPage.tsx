import { useState } from 'react'

import {
  Wallet,
  TrendingUp,
  TrendingDown,
} from 'lucide-react'

import { MainLayout } from '../layouts/MainLayout'

import { useAuth } from '../contexts/AuthContext'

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

  const { signOut } =
    useAuth()

  const [
    refreshTrigger,
    setRefreshTrigger,
  ] = useState(0)

  const [
    selectedYear,
    setSelectedYear,
  ] = useState(2026)

const {
  data: monthlyData,
  availableYears,
} = useMonthlyChart(
  refreshTrigger,
  selectedYear
)

  const {
    income,
    expense,
    total,
  } = useDashboardSummary(
    refreshTrigger
  )

  const {
    categories,
    subcategories,
  } = useExpenseCharts(
    refreshTrigger
  )

  async function handleLogout() {
    await signOut()
  }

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
        />

        <SummaryCard
          title="Receitas"
          value={formatBRL(
            income
          )}
          icon={TrendingUp}
          color="text-emerald-500"
        />

        <SummaryCard
          title="Despesas"
          value={formatBRL(
            expense
          )}
          icon={TrendingDown}
          color="text-red-500"
        />

        <SummaryCard
          title="Saldo Total"
          value={formatBRL(
            total
          )}
          icon={Wallet}
          highlight
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <ExpenseCategoryChart
          title="Divisão 50/30/20"
          data={categories}
        />

        <ExpenseCategoryChart
          title="Despesas por Categoria"
          data={subcategories}
        />
      </div>

<div className="mt-8">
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

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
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