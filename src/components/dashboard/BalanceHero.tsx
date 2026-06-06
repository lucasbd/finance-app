import {
  Eye,
  EyeOff,
} from 'lucide-react'

type Props = {
  total: number

  showValues: boolean

  setShowValues:
    React.Dispatch<
      React.SetStateAction<boolean>
    >
}

export function BalanceHero({
  total,
  showValues,
  setShowValues,
}: Props) {

  return (

    <div className="ml-6 flex flex-col justify-center">

      <div className="flex items-center gap-2">

  <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
    Saldo Total
  </p>

  <button
    type="button"
    onClick={() =>
      setShowValues(
        !showValues
      )
    }
    className="text-zinc-400 transition hover:text-zinc-700"
  >

    {showValues
      ? (
        <EyeOff
          size={16}
        />
      )
      : (
        <Eye
          size={16}
        />
      )}

  </button>

</div>

      <h2 className="text-xl font-bold leading-none text-zinc-900">

  {showValues
    ? total.toLocaleString(
        'pt-BR',
        {
          style: 'currency',
          currency: 'BRL',
        }
      )
    : '••••••••'}

</h2>

    </div>

  )

}