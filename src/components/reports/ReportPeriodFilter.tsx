type PeriodType =
  | '30d'
  | '90d'
  | '1y'
  | 'custom'

type Props = {
  period: PeriodType

  setPeriod: React.Dispatch<
    React.SetStateAction<PeriodType>
  >
}

export function ReportPeriodFilter({
  period,
  setPeriod,
}: Props) {

  return (

    <div className="flex flex-wrap gap-2">

      <button
        onClick={() =>
          setPeriod('30d')
        }
        className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${
          period === '30d'
            ? 'bg-violet-600 text-white'
            : 'bg-zinc-100 text-zinc-600'
        }`}
      >
        30 dias
      </button>

      <button
        onClick={() =>
          setPeriod('90d')
        }
        className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${
          period === '90d'
            ? 'bg-violet-600 text-white'
            : 'bg-zinc-100 text-zinc-600'
        }`}
      >
        90 dias
      </button>

      <button
        onClick={() =>
          setPeriod('1y')
        }
        className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${
          period === '1y'
            ? 'bg-violet-600 text-white'
            : 'bg-zinc-100 text-zinc-600'
        }`}
      >
        1 ano
      </button>

      <button
        onClick={() =>
          setPeriod('custom')
        }
        className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${
          period === 'custom'
            ? 'bg-violet-600 text-white'
            : 'bg-zinc-100 text-zinc-600'
        }`}
      >
        Personalizado
      </button>

    </div>

  )
}