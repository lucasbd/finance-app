import {
  useEffect,
  useState,
} from 'react'

import { User }
from 'lucide-react'

import { toast }
from 'sonner'

import { useAuth }
from '../../contexts/AuthContext'

import { supabase }
from '../../services/supabase'

export function ProfileSettings() {

  const { user } =
    useAuth()

  const [
    firstName,
    setFirstName,
  ] = useState('')

  const [
    lastName,
    setLastName,
  ] = useState('')

  const [
    email,
    setEmail,
  ] = useState('')

  const [
    loading,
    setLoading,
  ] = useState(false)

  useEffect(() => {

    if (!user) {
      return
    }

    setFirstName(
      user.user_metadata
        ?.first_name || ''
    )

    setLastName(
      user.user_metadata
        ?.last_name || ''
    )

    setEmail(
      user.email || ''
    )

  }, [user])

  async function handleSave() {

    try {

      setLoading(true)

      const {
        error,
      } =
        await supabase.auth.updateUser({

          email,

          data: {
            first_name:
              firstName,

            last_name:
              lastName,

            full_name:
              `${firstName} ${lastName}`,
          },
        })

      if (error) {
        throw error
      }

      toast.success(
        'Dados atualizados'
      )

    } catch (error) {

      toast.error(
        'Erro ao salvar alterações'
      )

    } finally {

      setLoading(false)

    }
  }

  return (

    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">

      <div className="mb-6 flex items-center gap-3">

        <User className="h-5 w-5 text-zinc-500" />

        <h2 className="text-xl font-semibold text-zinc-900">
          Dados pessoais
        </h2>

      </div>

      <div className="grid gap-6 lg:grid-cols-2">

        <div>

          <label className="mb-2 block text-sm font-medium text-zinc-700">
            Nome
          </label>

          <input
            type="text"
            value={firstName}
            onChange={(e) =>
              setFirstName(
                e.target.value
              )
            }
            className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
          />

        </div>

        <div>

          <label className="mb-2 block text-sm font-medium text-zinc-700">
            Sobrenome
          </label>

          <input
            type="text"
            value={lastName}
            onChange={(e) =>
              setLastName(
                e.target.value
              )
            }
            className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
          />

        </div>

      </div>

      <div className="mt-6">

        <label className="mb-2 block text-sm font-medium text-zinc-700">
          E-mail
        </label>

        <input
          type="email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
          className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
        />

      </div>

      <button
        onClick={handleSave}
        disabled={loading}
        className="mt-6 rounded-2xl bg-violet-600 px-5 py-3 font-medium text-white transition hover:bg-violet-700 disabled:opacity-50"
      >

        {loading
          ? 'Salvando...'
          : 'Salvar alterações'}

      </button>

    </div>
  )
}