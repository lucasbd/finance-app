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
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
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
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

        <h2 className="text-lg font-semibold text-zinc-900 sm:text-xl">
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
          className="rounded-2xl border border-zinc-200 bg-white h-10 px-3 shadow-sm outline-none"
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

      

        <ResponsiveContainer
  width="100%"
  height={260}
>
          <BarChart data={data}>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis dataKey="month" />

            <YAxis
  tick={{
    fontSize: 12,
  }}

  tickFormatter={(value) =>
    new Intl.NumberFormat(
      'pt-BR',
      {
        style: 'currency',
      currency: 'BRL',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }
    ).format(value)
  }
/>

            <Tooltip
              formatter={(value) =>
  formatBRL(
    Number(value || 0)
  )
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
    
  )
}