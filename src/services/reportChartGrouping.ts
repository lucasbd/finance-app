export type ChartGrouping =
  | 'day'
  | 'week'
  | 'month'

export function
getChartGrouping(
  startDate: string,
  endDate: string
): ChartGrouping {

  const start =
    new Date(
      startDate
    )

  const end =
    new Date(
      endDate
    )

  const diffDays =
    Math.ceil(

      (
        end.getTime() -
        start.getTime()
      )

      /

      (
        1000 *
        60 *
        60 *
        24
      )

    )

  if (
    diffDays <= 30
  ) {

    return 'day'

  }

  if (
    diffDays <= 90
  ) {

    return 'week'

  }

  return 'month'
}