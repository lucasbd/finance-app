import {
  useState,
} from 'react'

import { Lock }
from 'lucide-react'

import { toast }
from 'sonner'

import { supabase }
from '../../services/supabase'

export function SecuritySettings() {

  const [
    password,
    setPassword,
  ] = useState('')

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState('')

  const [
    loading,
    setLoading,
  ] = useState(false)

  async function handleChangePassword() {

    if (
      password !==
      confirmPassword
    ) {

      toast.error(
        'As senhas não coincidem'
      )

      return
    }

    if (
      password.length < 6
    ) {

      toast.error(
        'Senha muito curta'
      )

      return
    }

    try {

      setLoading(true)

      const {
        error,
      } =
        await supabase.auth.updateUser({
          password,
        })

      if (error) {
        throw error
      }

      setPassword('')
      setConfirmPassword('')

      toast.success(
        'Senha alterada'
      )

    } catch {

      toast.error(
        'Erro ao alterar senha'
      )

    } finally {

      setLoading(false)

    }
  }

  return (

    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">

      <div className="mb-6 flex items-center gap-3">

        <Lock className="h-5 w-5 text-zinc-500" />

        <h2 className="text-xl font-semibold text-zinc-900">
          Segurança
        </h2>

      </div>

      <div className="grid gap-6 lg:grid-cols-2">

        <div>

          <label className="mb-2 block text-sm font-medium text-zinc-700">
            Nova senha
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
          />

        </div>

        <div>

          <label className="mb-2 block text-sm font-medium text-zinc-700">
            Confirmar senha
          </label>

          <input
            type="password"
            value={
              confirmPassword
            }
            onChange={(e) =>
              setConfirmPassword(
                e.target.value
              )
            }
            className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
          />

        </div>

      </div>

      <button
        onClick={
          handleChangePassword
        }
        disabled={loading}
        className="mt-6 rounded-2xl bg-violet-600 px-5 py-3 font-medium text-white transition hover:bg-violet-700 disabled:opacity-50"
      >

        {loading
          ? 'Alterando...'
          : 'Alterar senha'}

      </button>

    </div>
  )
}