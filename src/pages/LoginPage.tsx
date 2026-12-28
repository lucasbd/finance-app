import { useState } from 'react'
import type { FormEvent } from 'react'

import { Wallet } from 'lucide-react'

import { useNavigate } from 'react-router-dom'

import { AuthLayout } from '../layouts/AuthLayout'
import { useAuth } from '../contexts/AuthContext'

import { ContactModal }
from '../components/ContactModal'

import { toast }
from 'sonner'

export function LoginPage() {

  const navigate =
    useNavigate()

  const {
    signIn,
    signUp,
    resetPassword,
  } = useAuth()

  const [
    tab,
    setTab,
  ] = useState<
    'login' |
    'register' |
    'reset'
  >('login')

  const [
    email,
    setEmail,
  ] = useState('')

  const [
    firstName,
    setFirstName,
  ] = useState('')

  const [
    lastName,
    setLastName,
  ] = useState('')

  const [
    password,
    setPassword,
  ] = useState('')

  const [
    loading,
    setLoading,
  ] = useState(false)

  const [
    showContactModal,
    setShowContactModal,
  ] = useState(false)

  async function handleSubmit(
    e: FormEvent<HTMLFormElement>
  ) {

    e.preventDefault()

    try {

      setLoading(true)

      if (
        tab === 'login'
      ) {

        await signIn(
          email,
          password
        )

        navigate(
          '/dashboard'
        )

      } else if (
        tab === 'register'
      ) {

        await signUp(
          firstName,
          lastName,
          email,
          password
        )

        toast.success(
          'Cadastro realizado! Enviamos um link de confirmação para seu e-mail. Confirme seu endereço antes de entrar.'
        )

        setTab(
          'login'
        )

      } else if (
        tab === 'reset'
      ) {

        await resetPassword(
          email
        )

        toast.success(
          'Email de recuperação enviado!'
        )

        setTab(
          'login'
        )

      }

    } catch (
      error: any
    ) {

      alert(
        error.message
      )

    } finally {

      setLoading(
        false
      )

    }

  }

  return (
    <AuthLayout>

      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">

        <div className="mb-8 text-center">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500 text-white">
            <Wallet size={32} />
          </div>

          <h1 className="text-4xl font-bold text-zinc-900">
            Finança
          </h1>

          <p className="mt-2 text-zinc-500">
            Acesse seu controle financeiro
          </p>

        </div>

        <div className="mb-6 flex rounded-2xl bg-zinc-100 p-1">

          <button
            type="button"
            onClick={() =>
              setTab(
                'login'
              )
            }
            className={`flex-1 rounded-xl py-2 font-medium transition ${
              tab === 'login'
                ? 'bg-white shadow'
                : 'text-zinc-500'
            }`}
          >
            Entrar
          </button>

          <button
            type="button"
            onClick={() =>
              setTab(
                'register'
              )
            }
            className={`flex-1 rounded-xl py-2 font-medium transition ${
              tab === 'register'
                ? 'bg-white shadow'
                : 'text-zinc-500'
            }`}
          >
            Cadastrar
          </button>

          <button
            type="button"
            onClick={() =>
              setTab(
                'reset'
              )
            }
            className={`flex-1 rounded-xl py-2 font-medium transition ${
              tab === 'reset'
                ? 'bg-white shadow'
                : 'text-zinc-500'
            }`}
          >
            Recuperar senha
          </button>

        </div>

        <form
          onSubmit={
            handleSubmit
          }
          className="space-y-5"
        >

          <div>

            {tab === 'register' && (

              <>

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
                    required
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
                    required
                  />

                </div>

              </>

            )}

            <label className="mb-2 block text-sm font-medium text-zinc-700">
              E-mail
            </label>

            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
              required
            />

          </div>

          {tab !== 'reset' && (

            <div>

              <label className="mb-2 block text-sm font-medium text-zinc-700">
                Senha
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
                required
              />

            </div>

          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >

            {
              loading
                ? 'Carregando...'
                : tab === 'login'
                ? 'Entrar'
                : tab === 'register'
                ? 'Cadastrar'
                : 'Enviar recuperação'
            }

          </button>

        </form>

        <div className="mt-8 text-center">

          <button
            type="button"
            onClick={() =>
              setShowContactModal(
                true
              )
            }
            className="inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-violet-600"
          >
            Contato
          </button>

        </div>

      </div>

      <ContactModal
        open={
          showContactModal
        }
        onClose={() =>
          setShowContactModal(
            false
          )
        }
      />

    </AuthLayout>
  )
}
