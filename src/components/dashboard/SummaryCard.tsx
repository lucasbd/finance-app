import {
  Pencil,
  Eye,
  EyeOff,
} from 'lucide-react'

type Props = {
  title: string
  value: string
  icon: any
  color?: string
  highlight?: boolean
  editable?: boolean
  showValues: boolean
  setShowValues: React.Dispatch<
    React.SetStateAction<boolean>
    >
}

export function SummaryCard({
  title,
  value,
  icon: Icon,
  color = 'text-zinc-500',
  highlight = false,
  editable = false,
  showValues = true,
setShowValues,
}: Props) {
  if (highlight) {
    return (
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-700 to-violet-400 p-5 text-white shadow-lg transition hover:shadow-xl">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-white/90">
            {title}
          </span>

          <div className="flex items-center gap-2">

  {setShowValues && (
    <button
      onClick={() =>
        setShowValues(
          !showValues
        )
      }
      className="transition hover:scale-110"
    >
      {showValues ? (
        <Eye className="h-5 w-5" />
      ) : (
        <EyeOff className="h-5 w-5" />
      )}
    </button>
  )}

  <Icon className="h-5 w-5" />

</div>
        </div>

        <p className="mt-4 text-4xl font-semibold tracking-tight">
          {showValues
  ? value
  : '••••••'}
        </p>

        <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-zinc-500">
          {title}
        </span>

        <div className="flex items-center gap-2">
          {editable && (
            <button className="text-zinc-400 transition hover:text-zinc-700">
              <Pencil className="h-4 w-4" />
            </button>
          )}

          <Icon
            className={`h-5 w-5 ${color}`}
          />
        </div>
      </div>

      <p className="mt-4 text-4xl font-semibold tracking-tight text-zinc-900">
        {showValues
  ? value
  : '••••••'}
      </p>
    </div>
  )
}