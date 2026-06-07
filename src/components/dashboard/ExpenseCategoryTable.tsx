import {
  useEffect,
  useState,
} from 'react'

import {
  X,
} from 'lucide-react'

import { toast }
  from 'sonner'

import {
  getTransactions,
} from '../../services/transactions'

import {
  getCategories,
} from '../../services/categories'

import type {
  Category,
} from '../../services/categories'

import {
  getCategoryLimits,
  upsertCategoryLimit,
  deleteCategoryLimit,
} from '../../services/categoryLimits'

import type {
  CategoryLimit,
} from '../../services/categoryLimits'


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

  const [
    categories,
    setCategories,
  ] = useState<Category[]>(
    []
  )

  const [
    categoryLimits,
    setCategoryLimits,
  ] = useState<
    CategoryLimit[]
  >([])

  const [
    editingLimit,
    setEditingLimit,
  ] = useState<string | null>(
    null
  )

  const [
    limitValue,
    setLimitValue,
  ] = useState('')

  const [viewMode, setViewMode] =
    useState<'all' | 'month'>(
      'month'
    )



  const [
    selectedMonth,
    setSelectedMonth,
  ] = useState('')

  const [
    selectedYear,
    setSelectedYear,
  ] = useState('')


  useEffect(() => {

    async function loadData() {

      const transactionsData =
        await getTransactions()

      const categoriesData =
        await getCategories()

      const limitsData =
        await getCategoryLimits(
          selectedMonth
        )

      setTransactions(
        transactionsData as Transaction[]
      )

      setCategories(
        categoriesData
      )

      setCategoryLimits(
        limitsData
      )
    }

    loadData()

  }, [selectedMonth])

  const availableYears = [
    ...new Set(
      transactions
        .filter(
          (transaction) =>
            transaction.transaction_date
        )
        .map(
          (transaction) =>
            transaction.transaction_date.split(
              '-'
            )[0]
        )
    ),
  ].sort(
    (a, b) =>
      b.localeCompare(a)
  )

  const availableMonths =
    selectedYear
      ? [
        ...new Set(
          transactions
            .filter(
              (
                transaction
              ) =>
                transaction.transaction_date.startsWith(
                  selectedYear
                )
            )
            .map(
              (
                transaction
              ) =>
                transaction.transaction_date.split(
                  '-'
                )[1]
            )
        ),
      ].sort(
        (a, b) =>
          b.localeCompare(a)
      )
      : []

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

  useEffect(() => {

    if (
      availableMonths.length > 0 &&
      !selectedMonth
    ) {

      const currentMonth =
        String(
          new Date().getMonth() + 1
        ).padStart(
          2,
          '0'
        )

      if (
        availableMonths.includes(
          currentMonth
        )
      ) {

        setSelectedMonth(
          currentMonth
        )

      } else {

        setSelectedMonth(
          availableMonths[0]
        )

      }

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

        const [
          year,
          month,
        ] = transaction.transaction_date
          .split('-')

        return (
          year ===
          selectedYear &&
          month ===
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

      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        <h2 className="text-2xl font-bold">
          Despesas por Categoria
        </h2>

        <div className="flex w-full flex-col gap-3 lg:w-auto lg:flex-row lg:items-center">

          <div className="flex rounded-2xl bg-zinc-100 p-1">

            <button
              onClick={() =>
                setViewMode(
                  'all'
                )
              }
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${viewMode ===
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
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${viewMode ===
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

              <div className="flex flex-col gap-3 sm:flex-row">

                <select
                  value={
                    selectedYear
                  }
                  onChange={(e) =>
                    setSelectedYear(
                      e.target.value
                    )
                  }
                  className="h-11 w-full rounded-2xl border border-zinc-200 bg-white px-4 text-sm font-medium shadow-sm outline-none sm:w-auto"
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
                  value={
                    selectedMonth
                  }
                  onChange={(e) =>
                    setSelectedMonth(
                      e.target.value
                    )
                  }
                  className="h-11 w-full rounded-2xl border border-zinc-200 bg-white px-4 text-sm font-medium shadow-sm outline-none sm:w-auto"
                >

                  {availableMonths.map(
                    (month) => (

                      <option
                        key={month}
                        value={month}
                      >

                        {new Date(
                          2000,
                          Number(month) - 1
                        ).toLocaleDateString(
                          'pt-BR',
                          {
                            month: 'long',
                          }
                        )}

                      </option>

                    )
                  )}

                </select>

              </div>
            )}

        </div>

      </div>

      <table className="w-full table-fixed">

        <thead>

          <tr className="border-b border-zinc-200 text-left text-sm text-zinc-500">

            <th className="w-[45%] pb-3 font-medium">
              Categoria
            </th>

            <th className="w-[35%] pb-3 text-left font-medium">
              Total gasto
            </th>

            {viewMode === 'month' && (

              <th className="pb-3 text-left font-medium">
                Limite
              </th>

            )}

          </tr>

        </thead>

        <tbody>

          {rows.map((row) => {

            const categoryData =
              categories.find(
                (category) =>
                  category.value ===
                  row.category
              )

            const categoryLimit =
              categoryLimits.find(
                (limit) =>
                  limit.category_value ===
                  row.category
              )

            const limit =
              Number(
                categoryLimit
                  ?.limit_amount || 0
              )

            const progress =
              limit > 0
                ? Math.min(
                  (row.total / limit) *
                  100,
                  999
                )
                : 0

            categories.find(
              (category) =>
                category.value ===
                row.category
            )

            return (

              <tr
                key={
                  row.category
                }
                className={`border-b border-zinc-100 ${progress >= 100
                  ? 'bg-red-50'
                  : ''
                  }`}
              >

                <td className="py-4 font-medium text-zinc-900">

                  {CATEGORY_LABEL[
                    row.category as keyof typeof CATEGORY_LABEL
                  ] ??
                    row.category}

                </td>

                <td className="py-4 align-top">

                  <div className="flex flex-col gap-2">

                    <p className="font-semibold text-zinc-900">

                      {formatBRL(
                        row.total
                      )}

                    </p>

                    {viewMode === 'month' &&
                      limit > 0 ? (

                      <div className="w-full max-w-sm">

                        <div
                          className="
            h-2.5
            overflow-hidden
            rounded-full
            bg-zinc-200
          "
                        >

                          <div
                            className={`h-full rounded-full transition-all ${progress >= 100
                              ? 'bg-red-500'
                              : progress >= 70
                                ? 'bg-yellow-500'
                                : 'bg-green-500'
                              }`}

                            style={{
                              width: `${Math.min(
                                progress,
                                100
                              )}%`,
                            }}
                          />

                        </div>

                        <p
                          className={`mt-1 text-xs font-medium ${progress >= 100
                            ? 'text-red-600'
                            : progress >= 70
                              ? 'text-yellow-600'
                              : 'text-zinc-500'
                            }`}
                        >

                          {formatBRL(
                            row.total
                          )}{' '}
                          /{' '}
                          {formatBRL(limit)}
                          {' • '}
                          {progress.toFixed(
                            0
                          )}
                          %

                          {progress >= 100 &&
                            ' • estourou'}

                        </p>

                      </div>

                    ) : (

                      viewMode === 'month' && (

                        <p className="text-xs text-zinc-400">
                          Sem limite definido
                        </p>

                      )

                    )}

                  </div>

                </td>

                {viewMode === 'month' && (
                  <td className="py-4 text-left">

                    {editingLimit ===
                      categoryData?.id ? (

                      <div className="flex gap-2">

                        <input
                          type="number"
                          min="1"

                          value={limitValue}

                          onChange={(e) =>
                            setLimitValue(
                              e.target.value
                            )
                          }

                          className="
          h-10
          w-28
          rounded-xl
          border
          border-zinc-200
          px-3
          text-sm
          outline-none
        "
                        />

                        <button
                          onClick={async () => {

                            const parsedValue =
                              Number(limitValue)

                            if (
                              limitValue.trim() === '' ||
                              Number.isNaN(
                                parsedValue
                              ) ||
                              parsedValue <= 0
                            ) {

                              toast.error(
                                'O limite deve ser maior que 1'
                              )

                              return
                            }

                            if (!categoryData) {
                              return
                            }

                            try {

                              await upsertCategoryLimit({

                                user_id:
                                  categoryData.user_id,

                                category_value:
                                  row.category,

                                month:
                                  selectedMonth,

                                limit_amount:
                                  parsedValue,
                              })

                              const updatedLimits =
                                await getCategoryLimits(
                                  selectedMonth
                                )

                              setCategoryLimits(
                                updatedLimits
                              )

                              setEditingLimit(
                                null
                              )

                              setLimitValue('')

                            } catch (error) {

                              console.error(error)
                            }
                          }}

                          className="
          rounded-xl
          bg-zinc-900
          px-3
          text-sm
          font-medium
          text-white
        "
                        >
                          Salvar
                        </button>

                        <button
                          onClick={() => {

                            setEditingLimit(
                              null
                            )

                            setLimitValue('')
                          }}

                          className="
    rounded-xl
    border
    border-zinc-200
    px-3
    text-sm
    font-medium
    text-zinc-600
    transition
    hover:bg-zinc-100
  "
                        >
                          Cancelar
                        </button>
                      </div>

                    ) : (

                      <div className="flex">

                        {categoryLimit ? (

                          <button
                            onClick={() => {

                              if (!categoryData) {
                                return
                              }

                              setEditingLimit(
                                categoryData.id
                              )

                              setLimitValue(
                                String(
                                  categoryLimit.limit_amount
                                )
                              )
                            }}

                            className="
    rounded-2xl
    border
    border-zinc-200
    bg-zinc-50
    px-4
    py-2
    text-sm
    font-medium
    shadow-sm
    transition
    hover:bg-zinc-100
  "
                          >

                            <div className="flex items-center gap-2">

                              <span>

                                {formatBRL(
                                  Number(
                                    categoryLimit.limit_amount
                                  )
                                )}

                              </span>

                              <div
                                onClick={async (
                                  event
                                ) => {

                                  event.stopPropagation()

                                  try {

                                    await deleteCategoryLimit(
                                      categoryLimit.id
                                    )

                                    const updatedLimits =
                                      await getCategoryLimits(
                                        selectedMonth
                                      )

                                    setCategoryLimits(
                                      updatedLimits
                                    )

                                  } catch (error) {

                                    console.error(error)
                                  }
                                }}

                                className="
        rounded-full
        p-0.5
        transition
        hover:bg-zinc-200
      "
                              >

                                <X className="h-3 w-3" />

                              </div>

                            </div>

                          </button>

                        ) : (

                          <button
                            onClick={() => {

                              if (!categoryData) {
                                return
                              }

                              setEditingLimit(
                                categoryData.id
                              )
                            }}

                            className="
            rounded-xl
border
border-zinc-200
bg-white
px-3
py-1.5
            text-sm
            font-medium
            shadow-sm
            transition
            hover:bg-zinc-100
          "
                          >
                            Definir limite
                          </button>

                        )}

                      </div>
                    )}

                  </td>

                )}

              </tr>
            )
          })}

        </tbody>

      </table>

    </div>
  )
}