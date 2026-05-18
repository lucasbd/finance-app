import { MainLayout } from '../layouts/MainLayout'

import { useAuth } from '../contexts/AuthContext'

import {
  Wallet,
  TrendingUp,
  TrendingDown,
} from 'lucide-react'

import { SummaryCard } from '../components/dashboard/SummaryCard'

import { TransactionForm } from '../components/dashboard/TransactionForm'

import { TransactionList } from '../components/dashboard/TransactionList'

import { useDashboardSummary } from '../hooks/useDashboardSummary'

export function DashboardPage() {
  const { user, signOut } =
    useAuth()

  const {
    income,
    expense,
    total,
  } = useDashboardSummary()

  async function handleLogout() {
    await signOut()
  }

  return (
    <MainLayout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">
            Dashboard
          </h1>

          <p className="mt-1 text-zinc-500">
            Olá,{' '}
            {
              user?.user_metadata
                .full_name
            }
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="rounded-2xl bg-red-500 px-5 py-3 font-medium text-white transition hover:bg-red-600"
        >
          Sair
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <SummaryCard
          title="Saldo Bancário"
          value="R$ 0,00"
          icon={Wallet}
          color="text-violet-500"
          editable
        />

        <SummaryCard
          title="Receitas"
          value={`R$ ${income.toFixed(
            2
          )}`}
          icon={TrendingUp}
          color="text-emerald-500"
        />

        <SummaryCard
          title="Despesas"
          value={`R$ ${expense.toFixed(
            2
          )}`}
          icon={TrendingDown}
          color="text-red-500"
        />

        <SummaryCard
          title="Saldo Total"
          value={`R$ ${total.toFixed(
            2
          )}`}
          icon={Wallet}
          highlight
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <TransactionForm />

        <TransactionList />
      </div>
    </MainLayout>
  )
}