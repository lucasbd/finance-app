import { useEffect, useState } from 'react'

import { getTransactions }
from '../services/transactions'

type ChartItem = {
  month: string
  income: number
  expense: number
}

const MONTHS = [
  'Jan',
  'Fev',
  'Mar',
  'Abr',
  'Mai',
  'Jun',
  'Jul',
  'Ago',
  'Set',
  'Out',
  'Nov',
  'Dez',
]

export function useMonthlyChart(
  refreshTrigger: number,
  selectedYear: number
) {

  const [data, setData] =
    useState<ChartItem[]>([])

  const [
    availableYears,
    setAvailableYears,
  ] = useState<number[]>([])

  useEffect(() => {

    async function loadData() {

      const transactions =
        await getTransactions()

      const monthlyData =
        MONTHS.map(
          (month) => ({
            month,
            income: 0,
            expense: 0,
          })
        )

      transactions.forEach(
        (transaction) => {

          const date =
            new Date(
              transaction.transaction_date
            )

          const year =
            date.getFullYear()

          if (
            year !==
            selectedYear
          ) {
            return
          }

          const monthIndex =
            date.getMonth()

          if (
            transaction.type ===
            'income'
          ) {

            monthlyData[
              monthIndex
            ].income +=
              Number(
                transaction.amount
              )

          } else {

            monthlyData[
              monthIndex
            ].expense +=
              Number(
                transaction.amount
              )

          }
        }
      )

      const years = [
        ...new Set(
          transactions.map(
            (transaction) =>
              new Date(
                transaction.transaction_date
              ).getFullYear()
          )
        ),
      ].sort((a, b) => b - a)

      setAvailableYears(years)

      setData(monthlyData)
    }

    loadData()

  }, [
    refreshTrigger,
    selectedYear,
  ])

  return {
    data,
    availableYears,
  }
}