export type ReportPeriod =
  | '30d'
  | '90d'
  | '1y'
  | 'custom'

export function getPeriodDates(
  period: ReportPeriod
) {

  const endDate =
    new Date()

  const startDate =
    new Date()

  switch (period) {

    case '30d':

      startDate.setDate(
        endDate.getDate() - 30
      )

      break

    case '90d':

      startDate.setDate(
        endDate.getDate() - 90
      )

      break

    case '1y':

      startDate.setFullYear(
        endDate.getFullYear() - 1
      )

      break

    case 'custom':

      break

  }

  return {

    startDate:
      startDate
        .toISOString()
        .split('T')[0],

    endDate:
      endDate
        .toISOString()
        .split('T')[0],

  }

}