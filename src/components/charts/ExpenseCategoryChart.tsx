import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts'

type Props = {
  title: string

  data: {
    name: string
    value: number
  }[]
}

const COLORS = [
  'oklch(0.65 0.22 280)',
  'oklch(0.72 0.18 180)',
  'oklch(0.74 0.17 145)',
  'oklch(0.78 0.18 70)',
  'oklch(0.68 0.22 25)',
  'oklch(0.70 0.20 330)',
]

function formatBRL(
  value: number
) {
  return new Intl.NumberFormat(
    'pt-BR',
    {
      style: 'currency',
      currency: 'BRL',
    }
  ).format(value)
}

function CustomTooltip({
  active,
  payload,
}: any) {

  if (
    active &&
    payload &&
    payload.length
  ) {

    const item =
      payload[0]

    const value =
      Number(item.value)

    const total =
      item.payload.total

    const percent =
      (
        (value / total) *
        100
      ).toFixed(1)

    return (
      <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-xl">

        <p className="text-sm text-zinc-500">
          {item.name}
        </p>

        <p className="mt-1 text-base font-semibold text-zinc-900">
          {formatBRL(value)}
        </p>

        <p className="text-sm text-zinc-500">
          {percent}%
        </p>

      </div>
    )
  }

  return null
}

export function ExpenseCategoryChart({
  title,
  data,
}: Props) {

  const total = data.reduce(
    (sum, item) =>
      sum + item.value,
    0
  )

  const chartData =
    data.map((item) => ({
      ...item,
      total,
    }))

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">

      <div className="flex items-start justify-between gap-4">

  <h2 className="text-lg font-semibold text-zinc-900">
    {title}
  </h2>

  </div>

    <div className="mt-4 h-[260px] min-w-0">

  <ResponsiveContainer
    width="100%"
    height="100%"
  >
          <PieChart>

            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              outerRadius="80%"
              stroke="transparent"
              labelLine={false}
              isAnimationActive={false}
              label={({ percent }) =>
                (percent ?? 0) > 0.05
                  ? `${(
                      (percent ?? 0) * 100
                    ).toFixed(0)}%`
                  : ''
              }
            >

              {chartData.map(
                (
                  entry,
                  index
                ) => (
                  <Cell
                   key={`${entry.name}-${index}`}
                    fill={
                      COLORS[
                        index %
                          COLORS.length
                      ]
                    }
                  />
                )
              )}

            </Pie>

            <Tooltip
              content={
                <CustomTooltip />
              }
            />

            <Legend
              iconType="circle"
              wrapperStyle={{
                paddingTop: 10,
                fontSize: 13,
              }}
            />

          </PieChart>
        </ResponsiveContainer>

      </div>
    </div>
  )
}