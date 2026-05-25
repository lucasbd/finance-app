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
  refreshTrigger: number
) {
  const [
    categories,
    setCategories,
  ] = useState<ChartItem[]>([])

  const [
    subcategories,
    setSubcategories,
  ] = useState<ChartItem[]>([])

  useEffect(() => {
    async function loadData() {
      const transactions =
        await getTransactions()

      const expenses =
        transactions.filter(
          (transaction) =>
            transaction.type ===
            'expense'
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
  }, [refreshTrigger])

  return {
    categories,
    subcategories,
  }
}