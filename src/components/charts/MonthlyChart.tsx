import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts'

type Props = {
  data: {
    month: string
    income: number
    expense: number
  }[]

  selectedYear: number

  setSelectedYear: (
    year: number
  ) => void

  availableYears: number[]
}

function formatBRL(
  value: number
) {
  return new Intl.NumberFormat(
    'pt-BR',
    {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }
  ).format(value)
}

export function MonthlyChart({
  data,
  selectedYear,
  setSelectedYear,
availableYears,
}: Props) {

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">

      <div className="mb-6 flex items-center justify-between">

        <h2 className="text-xl font-semibold text-zinc-900">
          Receitas e Despesas por Mês
        </h2>

        <select
          value={selectedYear}
          onChange={(e) =>
            setSelectedYear(
              Number(
                e.target.value
              )
            )
          }
          className="rounded-2xl border border-zinc-200 bg-white px-4 py-2 shadow-sm outline-none"
        >
          {availableYears.map(
  (year) => (
    <option
      key={year}
      value={year}
    >
      {year}
    </option>
  )
)}
        </select>

      </div>

      <div className="h-[320px]">

        <ResponsiveContainer>
          <BarChart data={data}>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis dataKey="month" />

            <YAxis
              tickFormatter={(value) =>
                `${value / 1000}k`
              }
            />

            <Tooltip
              formatter={(
                value: number
              ) =>
                formatBRL(value)
              }
            />

            <Legend />

            <Bar
              dataKey="income"
              name="Receitas"
              fill="oklch(0.60 0.20 250)"
              radius={[
                6,
                6,
                0,
                0,
              ]}
            />

            <Bar
              dataKey="expense"
              name="Despesas"
              fill="oklch(0.65 0.22 25)"
              radius={[
                6,
                6,
                0,
                0,
              ]}
            />

          </BarChart>
        </ResponsiveContainer>

      </div>
    </div>
  )
}