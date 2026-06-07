import {
  useEffect,
  useState,
} from 'react'

import {
  getTransactions,
} from '../services/transactions'

type ChartData = {
  month: string

  [key: string]:
  string | number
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

export function useReportsChart(selectedYear: number) {

  const [
    data,
    setData,
  ] = useState<
    ChartData[]
  >([])

  useEffect(() => {

    async function loadData() {

      const transactions =
        await getTransactions()

      if (
        !transactions
      ) {
        return
      }

      const expenses =
        transactions.filter(
          (
            transaction
          ) =>
            transaction.type ===
            'expense'
        )

      const totals:
        Record<
          string,
          number
        > = {}

      expenses.forEach(
        (
          transaction
        ) => {

          const key =
            transaction.subcategory

          totals[key] =
            (
              totals[key] || 0
            ) +
            Number(
              transaction.amount
            )

        }
      )

      const topCategories =
        Object.entries(
          totals
        )
          .sort(
            (
              a,
              b
            ) =>
              b[1] - a[1]
          )
          .map(
            (
              item
            ) =>
              item[0]
          )

      const monthlyData =
        MONTHS.map(
          (
            month,
            index
          ) => {

            const row:
              ChartData = {
              month,
            }

            topCategories.forEach(
              (
                category
              ) => {

                const total =
                  expenses
                    .filter(
                      (
                        transaction
                      ) => {

                        const [
                          year,
                          month,
                        ] =
                          transaction.transaction_date
                            .split('-')

                        return (
                          transaction.subcategory ===
                          category &&
                          Number(month) - 1 ===
                          index &&
                          Number(year) ===
                          selectedYear
                        )

                      }
                    )
                    .reduce(
                      (
                        sum,
                        transaction
                      ) =>
                        sum +
                        Number(
                          transaction.amount
                        ),
                      0
                    )

                row[
                  category
                ] = total

              }
            )

            return row

          }
        )

      setData(
        monthlyData
      )

    }

    loadData()

  }, [selectedYear])

  return data

}