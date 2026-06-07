import { useEffect, useState } from 'react'

import { getTransactions } from '../services/transactions'

type Summary = {
  income: number
  expense: number
  total: number
}

export function useDashboardSummary(
  refreshTrigger: number,
  selectedYear?: number
) {
  const [summary, setSummary] =
    useState<Summary>({
      income: 0,
      expense: 0,
      total: 0,
    })

  useEffect(() => {
    async function loadSummary() {
      try {
        const transactions =
          await getTransactions()

        if (!transactions) {
          return
        }

        const filteredTransactions =
          selectedYear

            ? transactions.filter(
              (transaction) => {

                if (
                  !transaction.transaction_date
                ) {
                  return false
                }

                return (
                  Number(
                    transaction.transaction_date
                      .split('-')[0]
                  ) === selectedYear
                )

              }
            )

            : transactions

        const income =
          filteredTransactions
            .filter(
              (transaction) =>
                transaction.type ===
                'income'
            )
            .reduce(
              (total, transaction) =>
                total +
                Number(
                  transaction.amount
                ),
              0
            )

        const expense =
          filteredTransactions
            .filter(
              (transaction) =>
                transaction.type ===
                'expense'
            )
            .reduce(
              (total, transaction) =>
                total +
                Number(
                  transaction.amount
                ),
              0
            )

        setSummary({
          income,
          expense,
          total:
            income - expense,
        })
      } catch (error) {
        console.error(error)
      }
    }

    loadSummary()
  }, [refreshTrigger,
    selectedYear,])

  return summary
}