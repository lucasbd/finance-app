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

function getWeekKey(
  date: Date
) {

  const firstDay =
    new Date(
      date.getFullYear(),
      date.getMonth(),
      1
    )

  const diff =
    date.getDate() -
    firstDay.getDate()

  const week =
    Math.floor(
      diff / 7
    ) + 1

  return `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(
    2,
    '0'
  )}-S${week}`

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

      function getBucketKey(
        dateString: string
      ) {

        const date =
          new Date(
            dateString
          )

        if (
          grouping ===
          'day'
        ) {

          return dateString

        }

        if (
          grouping ===
          'week'
        ) {

          return getWeekKey(
            date
          )

        }

        return dateString.substring(
          0,
          7
        )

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

            if (
              grouping ===
              'week'
            ) {

              const [
                month,
                week,
              ] =
                bucketKey.split(
                  '-'
                )

              label =
                `${week}/${month}`

            }

            if (
              grouping ===
              'day'
            ) {

              const [
                month,
                day,
              ] =
                bucketKey.split(
                  '-'
                )

              label =
                `${day}/${month}`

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