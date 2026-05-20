type Props = {
  activeTab:
    | 'user'
    | 'system'

  setActiveTab: React.Dispatch<
    React.SetStateAction<
      'user' | 'system'
    >
  >
}

export function SettingsTabs({
  activeTab,
  setActiveTab,
}: Props) {

  return (

    <div className="flex w-fit rounded-2xl border border-zinc-200 bg-zinc-100 p-1 shadow-sm">

      <button
        onClick={() =>
          setActiveTab(
            'user'
          )
        }
        className={`rounded-xl px-5 py-2 text-sm font-medium transition ${
          activeTab ===
          'user'
            ? 'bg-white text-zinc-900 shadow-sm'
            : 'text-zinc-500 hover:text-zinc-700'
        }`}
      >
        Usuário
      </button>

      <button
        onClick={() =>
          setActiveTab(
            'system'
          )
        }
        className={`rounded-xl px-5 py-2 text-sm font-medium transition ${
          activeTab ===
          'system'
            ? 'bg-white text-zinc-900 shadow-sm'
            : 'text-zinc-500 hover:text-zinc-700'
        }`}
      >
        Sistema
      </button>

    </div>
  )
}