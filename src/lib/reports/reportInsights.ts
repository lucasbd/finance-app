export type InsightItem = {

  title: string

  description: string

}

export type ReportInsights = {

  currentMonthTopCategory:
    InsightItem

}

export function buildReportInsights(
  transactions: any[],
  getLabel: (key: string) => string = (key) => key
): ReportInsights {

  const today =
    new Date()

  const currentYear =
    String(
      today.getFullYear()
    )

  const currentMonth =
    String(
      today.getMonth() + 1
    ).padStart(
      2,
      '0'
    )

const MONTH_LABELS = [

  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',

]

const currentMonthLabel =
  MONTH_LABELS[
    today.getMonth()
  ]


  /*
    Apenas despesas
    do mês atual
  */

  const currentMonthExpenses =
    transactions.filter(
      transaction =>

        transaction.type ===
          'expense' &&

        transaction.transaction_date.startsWith(
          `${currentYear}-${currentMonth}`
        )
    )

  /*
    Sem lançamentos
  */

  if (
    currentMonthExpenses.length ===
    0
  ) {

    return {

      currentMonthTopCategory: {

        title:
           `Maior gasto no mês de ${currentMonthLabel}`,

        description:

          `Ainda não existem despesas registradas em ${currentMonthLabel}.`

      },

    }

  }

  /*
    Agrupa por
    subcategoria
  */

  const totals:
    Record<
      string,
      number
    > = {}

  currentMonthExpenses.forEach(
    transaction => {

      const key =
        transaction.subcategory

      if (!key) {
        return
      }

      totals[key] =
        (
          totals[key] ||
          0
        ) +
        Number(
          transaction.amount
        )

    }
  )

  const ordered =
    Object.entries(
      totals
    )

      .sort(
        (
          a,
          b
        ) =>

          b[1] -
          a[1]
      )

  // Há despesas no mês, mas nenhuma tem subcategoria
  if (ordered.length === 0) {
    return {
      currentMonthTopCategory: {
        title:
          `Maior gasto no mês de ${currentMonthLabel}`,
        description:
          `Há despesas em ${currentMonthLabel}, mas nenhuma tem subcategoria para comparar.`
      },
    }
  }

  const [
    topCategory,
    topValue,
  ] =
    ordered[0]

  const totalMonth =
    ordered.reduce(
      (
        sum,
        item
      ) =>

        sum +
        item[1],

      0
    )

  const percentage =
    (
      topValue /
      totalMonth *
      100
    ).toFixed(
      0
    )

  return {

    currentMonthTopCategory: {

      title:
         `Maior gasto no mês de ${currentMonthLabel}`,

           description:
        `${getLabel(topCategory)} representa ${percentage}% das despesas de ${currentMonthLabel}.`

    },

  }

}