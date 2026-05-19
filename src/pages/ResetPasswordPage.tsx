import { useState } from 'react'

import { supabase }
from '../services/supabase'

import { toast }
from 'sonner'

import { useNavigate }
from 'react-router-dom'

export function ResetPasswordPage() {

  const navigate =
    useNavigate()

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

  async function handleResetPassword(
    event: React.FormEvent
  ) {

    event.preventDefault()

    if (
      password !==
      confirmPassword
    ) {

      toast.error(
        'As senhas não coincidem'
      )

      return
    }

    try {

      setLoading(true)

      const { error } =
        await supabase.auth.updateUser({
          password,
        })

      if (error) {
        throw error
      }

      toast.success(
        'Senha alterada com sucesso!'
      )

      navigate('/')

    } catch (error: any) {

      toast.error(
        error.message
      )

    } finally {

      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-100 px-4">

      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">

        <h1 className="text-3xl font-bold text-zinc-900">
          Nova senha
        </h1>

        <p className="mt-2 text-zinc-500">
          Digite sua nova senha
        </p>

        <form
          onSubmit={
            handleResetPassword
          }
          className="mt-8 space-y-5"
        >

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
              required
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
              required
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-violet-600 py-3 font-semibold text-white transition hover:bg-violet-700"
          >
            {loading
              ? 'Salvando...'
              : 'Alterar senha'}
          </button>

        </form>
      </div>
    </div>
  )
}