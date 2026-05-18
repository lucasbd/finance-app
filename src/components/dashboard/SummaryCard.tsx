import type { LucideIcon } from 'lucide-react'

import { Pencil } from 'lucide-react'

type Props = {
  title: string
  value: string

  icon: LucideIcon

  color?: string

  highlight?: boolean

  editable?: boolean
}

export function SummaryCard({
  title,
  value,
  icon: Icon,

  color = 'text-violet-500',

  highlight = false,

  editable = false,
}: Props) {
  return (
    <div
      className={`rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        highlight
          ? 'border-0 bg-gradient-to-r from-violet-500 to-violet-400 text-white'
          : 'bg-white shadow-sm'
      }`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`text-sm font-medium ${
            highlight
              ? 'text-white/80'
              : 'text-zinc-500'
          }`}
        >
          {title}
        </span>

        <div className="flex items-center gap-2">
          {editable && (
            <button className="flex h-7 w-7 items-center justify-center rounded-md transition hover:bg-zinc-100">
              <Pencil
                size={14}
                className="text-zinc-500"
              />
            </button>
          )}

          <Icon
            size={20}
            className={
              highlight
                ? 'text-white'
                : color
            }
          />
        </div>
      </div>

      <p
        className={`mt-3 text-3xl font-semibold tracking-tight ${
          highlight
            ? 'text-white'
            : 'text-zinc-900'
        }`}
      >
        {value}
      </p>
    </div>
  )
}