import { useState } from 'react'

import { X } from 'lucide-react'

import { toast }
  from 'sonner'

import {
  createContactMessage,
  sendContactEmail,
}
  from '../services/contact'

type Props = {
  open: boolean

  onClose: () => void
}

function formatPhone(
  value: string
) {

  const numbers =
    value.replace(
      /\D/g,
      ''
    )

  return numbers
    .replace(
      /^(\d{2})(\d)/,
      '($1) $2'
    )
    .replace(
      /(\d{5})(\d)/,
      '$1-$2'
    )
    .slice(0, 15)

}

export function ContactModal({
  open,
  onClose,
}: Props) {

  const [
    name,
    setName,
  ] = useState('')

  const [
    email,
    setEmail,
  ] = useState('')

  const [
    phone,
    setPhone,
  ] = useState('')

  const [
    subject,
    setSubject,
  ] = useState('Dúvida')

  const [
    message,
    setMessage,
  ] = useState('')

  // Campo isca (honeypot): pessoas não veem, robôs preenchem
  const [website, setWebsite] = useState('')

  const [
    loading,
    setLoading,
  ] = useState(false)

  if (!open) {
    return null
  }

  async function handleSubmit() {

    if (
      !email.trim()
    ) {

      toast.error(
        'Informe seu e-mail.'
      )

      return

    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (
      !emailRegex.test(
        email
      )
    ) {

      toast.error(
        'Informe um e-mail válido.'
      )

      return

    }

    const phoneNumbers =
      phone.replace(
        /\D/g,
        ''
      )

    if (
      phone &&
      phoneNumbers.length !== 11
    ) {

      toast.error(
        'Informe um WhatsApp válido.'
      )

      return

    }

    if (
      !message.trim()
    ) {

      toast.error(
        'Digite uma mensagem.'
      )

      return

    }

    // Honeypot: se um robô preencheu o campo escondido, finge sucesso
    // e não chama nenhuma das duas funções (nada é gravado nem enviado).
    if (website.trim() !== '') {

      toast.success(
        'Mensagem enviada com sucesso!'
      )

      onClose()

      return

    }

    try {

      setLoading(
        true
      )

      const data = {
        name,
        email,
        phone,
        subject,
        message,
      }

      await createContactMessage(
        data
      )

      await sendContactEmail(
        data
      )

      toast.success(
        'Mensagem enviada com sucesso!'
      )

      setName('')
      setEmail('')
      setPhone('')
      setSubject(
        'Dúvida'
      )
      setMessage('')

      onClose()

    } catch {

      toast.error(
        'Erro ao enviar mensagem.'
      )

    } finally {

      setLoading(
        false
      )

    }

  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

      <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">

        <div className="mb-6 flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-bold text-zinc-900">
              Contato
            </h2>

            <p className="text-sm text-zinc-500">
              Envie dúvidas, sugestões ou feedback.
            </p>

          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 transition hover:bg-zinc-100"
          >
            <X size={20} />
          </button>

        </div>

        <div className="space-y-4">

          <div>

            <label className="mb-2 block text-sm font-medium text-zinc-700">
              Nome
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(
                  e.target.value
                )
              }
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
            />

          </div>

          <div>

            <label className="mb-2 block text-sm font-medium text-zinc-700">
              E-mail *
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              autoComplete="email"
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
            />

          </div>

          <div>

            <label className="mb-2 block text-sm font-medium text-zinc-700">
              WhatsApp
            </label>

            <input
              type="text"
              value={phone}
              onChange={(e) =>
                setPhone(
                  formatPhone(
                    e.target.value
                  )
                )
              }
              placeholder="(31) 99999-9999"
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
            />

          </div>

          <div>

            <label className="mb-2 block text-sm font-medium text-zinc-700">
              Assunto
            </label>

            <select
              value={subject}
              onChange={(e) =>
                setSubject(
                  e.target.value
                )
              }
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
            >

              <option>
                Dúvida
              </option>

              <option>
                Sugestão
              </option>

              <option>
                Outro
              </option>

            </select>

          </div>

          <div>

            <label className="mb-2 block text-sm font-medium text-zinc-700">
              Mensagem *
            </label>

            <textarea
              rows={5}
              value={message}
              onChange={(e) =>
                setMessage(
                  e.target.value
                )
              }
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
            />

          </div>

          <div
            aria-hidden="true"
            className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
          >

            <label>
              Não preencha este campo
            </label>

            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) =>
                setWebsite(
                  e.target.value
                )
              }
              tabIndex={-1}
              autoComplete="off"
            />

          </div>

          <button
            type="button"
            onClick={
              handleSubmit
            }
            disabled={
              loading
            }
            className="w-full rounded-2xl bg-violet-600 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {
              loading
                ? 'Enviando...'
                : 'Enviar mensagem'
            }
          </button>

        </div>

      </div>

    </div>
  )
}