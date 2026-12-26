import {
  useEffect,
  useState,
} from 'react'

import {
  getTransactions,
} from '../services/transactions'

import type {
  ChartGrouping,
} from '../services/reportChartGrouping'

type ChartData = {
  period: string

  [key: string]:
  string | number
}

const MONTH_LABELS = [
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

function getWeekKey(dateString: string) {
  const [year, month, day] = dateString.split('-')

  // Dias 1 a 7 = semana 1, 8 a 14 = semana 2, e assim por diante
  const week = Math.floor((Number(day) - 1) / 7) + 1

  return `${year}-${month}-S${week}`
}

export function useReportsChart(
  startDate: string,
  endDate: string,
  grouping: ChartGrouping
) {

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
            'expense' &&

            transaction.transaction_date >=
            startDate &&

            transaction.transaction_date <=
            endDate
        )

      const categoryTotals:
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

          categoryTotals[
            key
          ] =
            (
              categoryTotals[
              key
              ] || 0
            ) +
            Number(
              transaction.amount
            )

        }
      )

      const topCategories =
        Object.entries(
          categoryTotals
        )

          .sort(
            (
              a,
              b
            ) =>
              Number(
                b[1]
              ) -
              Number(
                a[1]
              )
          )

          .map(
            (
              item
            ) =>
              item[0]
          )

            function getBucketKey(dateString: string) {

        if (grouping === 'day') {
          return dateString
        }

        if (grouping === 'week') {
          return getWeekKey(dateString)
        }

        return dateString.substring(0, 7)
      }

      const bucketKeys =
        Array.from(

          new Set(

            expenses.map(
              (
                transaction
              ) =>

                getBucketKey(
                  transaction.transaction_date
                )
            )

          )

        )

          .sort()

      const chartData =
        bucketKeys.map(
          (
            bucketKey
          ) => {

            let label =
              bucketKey

            if (
              grouping ===
              'month'
            ) {

              const [
                year,
                month,
              ] =
                bucketKey.split(
                  '-'
                )

              label =
                `${MONTH_LABELS[
                Number(
                  month
                ) - 1
                ]}/${year.slice(
                  2
                )}`

            }

                      if (grouping === 'week') {
              const [, month, week] =
                bucketKey.split('-')

              label = `${week}/${month}`
            }

            if (grouping === 'day') {
              const [, month, day] =
                bucketKey.split('-')

              label = `${day}/${month}`
            }

            const row: ChartData = {

              period:
                label,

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
                      ) =>

                        transaction.subcategory ===
                        category &&

                        getBucketKey(
                          transaction.transaction_date
                        ) ===
                        bucketKey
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
                ] =
                  total

              }
            )

            return row

          }
        )

      setData(
        chartData
      )

    }

    loadData()

  }, [
    startDate,
    endDate,
    grouping,
  ])

  return data

}