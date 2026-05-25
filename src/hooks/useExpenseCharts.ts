import { useEffect, useState } from 'react'

import { getTransactions } from '../services/transactions'

import {
  PRIMARY_LABEL,
  CATEGORY_LABEL,
} from '../lib/categories'

type ChartItem = {
  name: string
  value: number
}

export function useExpenseCharts(
  refreshTrigger: number,
  viewMode: 'all' | 'month',
  selectedYear: number,
  selectedMonth: string
) {
  const [
    categories,
    setCategories,
  ] = useState<ChartItem[]>([])

  const [
    subcategories,
    setSubcategories,
  ] = useState<ChartItem[]>([])

  const [
  availableYears,
  setAvailableYears,
] = useState<number[]>([])

const [
  availableMonths,
  setAvailableMonths,
] = useState<string[]>([])

  useEffect(() => {
    async function loadData() {
      const transactions =
        await getTransactions()

      const years = [
  ...new Set(
    transactions
      .filter(
        (transaction) =>
          transaction.transaction_date
      )
      .map(
        (transaction) => {

          const [
            year,
          ] =
            transaction.transaction_date
              .split('-')
              .map(Number)

          return year
        }
      )
  ),
].sort(
  (a, b) => b - a
)

setAvailableYears(
  years
)

const months = [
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
              .map(Number)

          return (
            year ===
            selectedYear
          )
        }
      )
      .map(
        (transaction) => {

          const [
            ,
            month,
          ] =
            transaction.transaction_date
              .split('-')
              .map(Number)

          return String(
            month
          ).padStart(2, '0')
        }
      )
  ),
].sort(
  (a, b) =>
    Number(b) -
    Number(a)
)

setAvailableMonths(
  months
)

      const expenses =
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
      ] = transaction.transaction_date
        .split('-')
        .map(Number)

     if (!selectedMonth) {
  return (
    year === selectedYear
  )
}

return (
  year === selectedYear &&
  String(month).padStart(
    2,
    '0'
  ) === selectedMonth
)
    }
  )

      // categorias principais
      const groupedCategories =
        expenses.reduce(
          (
            acc,
            transaction
          ) => {
            const key =
              transaction.category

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

      // subcategorias
      const groupedSubcategories =
        expenses.reduce(
          (
            acc,
            transaction
          ) => {
            const key =
              transaction.subcategory

            if (!key) return acc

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

    setCategories(
  Object.entries(
    groupedCategories
  ).map(
    ([name, value]) => ({
      name:
  PRIMARY_LABEL[
    name as keyof typeof PRIMARY_LABEL
  ] || name,
      value: Number(value),
    })
  )
)

 setSubcategories(
  Object.entries(
    groupedSubcategories
  )
    .map(
      ([name, value]) => ({
        name:
          CATEGORY_LABEL[
            name as keyof typeof CATEGORY_LABEL
          ] || name,
        value: Number(value),
      })
    )
    .filter(
      (item) =>
        item.name
    )
)
    }

    loadData()
  }, [
  refreshTrigger,
  viewMode,
  selectedYear,
  selectedMonth,
])

  return {
  categories,
  subcategories,
  availableYears,
  availableMonths,
}
}