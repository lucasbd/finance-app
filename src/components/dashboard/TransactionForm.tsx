import {
  useEffect,
  useState,
  useRef,
} from 'react'

import { toast } from 'sonner'

import { useAuth } from '../../contexts/AuthContext'

import {
  createTransaction,
} from '../../services/transactions'
import {
  getCategories,
} from '../../services/categories'

import type {
  Category,
} from '../../services/categories'


function addMonths(
  dateString: string,
  months: number
) {

  const date =
    new Date(dateString)

  date.setMonth(
    date.getMonth() +
    months
  )

  return date.toLocaleDateString(
    'en-CA'
  )
}

type Props = {
  onTransactionCreated: () => void
}

export function TransactionForm({
  onTransactionCreated,
}: Props) {
  const { user } = useAuth()

  const [type, setType] =
    useState<'income' | 'expense'>(
      'income'
    )

  const [title, setTitle] =
    useState('')

  const [amount, setAmount] =
    useState('')

  const [loading, setLoading] =
    useState(false)

  const [
    categories,
    setCategories,
  ] = useState<Category[]>([])

  const [
    incomeCategory,
    setIncomeCategory,
  ] = useState('salary')

  const [
    primaryCategory,
    setPrimaryCategory,
  ] = useState('essencial')

  const [transactionDate, setTransactionDate] =
    useState(
      new Date()
        .toLocaleDateString(
          'en-CA'
        )
    )

  const [
    installment,
    setInstallment,
  ] = useState(false)

  const [
    isCreditCard,
    setIsCreditCard,
  ] = useState(false)

  const [
    installmentCount,
    setInstallmentCount,
  ] = useState('')

  const amountInputRef =
    useRef<HTMLInputElement>(null)

  const [
    secondaryCategory,
    setSecondaryCategory,
  ] = useState('alimentacao')

  useEffect(() => {

    async function loadCategories() {

      try {

        const data =
          await getCategories()

        setCategories(data)

      } catch (error) {

        console.error(error)

        toast.error(
          'Erro ao carregar categorias'
        )
      }
    }

    loadCategories()

  }, [])

  function handleTypeChange(
    newType: 'income' | 'expense'
  ) {
    setType(newType)

    if (newType === 'income') {
      setInstallment(false)
      setInstallmentCount('')
      setIsCreditCard(false)
    }
  }

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault()

    if (!user) return

    if (!title.trim()) {
      toast.error(
        'Informe uma descrição'
      )

      return
    }

    const normalizedAmount =
      Number(
        amount
          .replace(/\./g, '')
          .replace(',', '.')
      )

    if (
      !amount ||
      normalizedAmount <= 0
    ) {
      toast.error(
        'Informe um valor válido'
      )

      return
    }

    try {
      setLoading(true)

      const amountNumber =
        normalizedAmount

      if (
        type === 'expense' &&
        installment &&
        Number(
          installmentCount
        ) > 1
      ) {

        const totalCents =
          Math.round(
            amountNumber * 100
          )

        const count =
          Number(
            installmentCount
          )

        const baseInstallment =
          Math.floor(
            totalCents / count
          )

        const remainder =
          totalCents % count

        for (
          let i = 0;
          i < count;
          i++
        ) {

          const installmentValue =
            (
              baseInstallment +
              (i === 0
                ? remainder
                : 0)
            ) / 100

          await createTransaction({
            user_id: user.id,

            type,

            amount:
              installmentValue,

            title: `${title} ${i + 1
              }/${count}`,

            category:
              primaryCategory,

            subcategory:
              secondaryCategory,

            transaction_date:
              addMonths(
                transactionDate,
                i
              ),

            is_credit_card:
              isCreditCard,

            is_installment: true,
          })
        }

      } else {

        await createTransaction({
          user_id: user.id,

          type,

          amount: amountNumber,

          title,

          category:
            type === 'income'
              ? incomeCategory
              : primaryCategory,

          subcategory:
            type === 'expense'
              ? secondaryCategory
              : null,

          transaction_date:
            transactionDate,

          is_credit_card:
            isCreditCard,

          is_installment: false,
        })
      }

      setTitle('')
      setAmount('')
      setInstallment(false)
      setInstallmentCount('')

      requestAnimationFrame(() => {
        amountInputRef.current?.focus()
      })
      toast.success(
        type === 'income'
          ? 'Receita adicionada'
          : 'Despesa adicionada'
      )
      onTransactionCreated()
    } catch (error) {
      console.error(error)

      toast.error(
        'Erro ao criar transação'
      )
    } finally {
      setLoading(false)
    }
  }

  const incomeCategories =
    categories.filter(
      (category) =>
        category.type ===
        'income'
    )

  const expenseCategories =
    categories.filter(
      (category) =>
        category.type ===
        'expense'
    )

  const subcategories =
    categories.filter(
      (category) =>
        category.type ===
        'subcategory'
    )

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white p-6 shadow-sm"
    >
      <h2 className="mb-6 text-2xl font-bold">
        Nova Transação
      </h2>

      <div className="mb-6 flex rounded-2xl bg-zinc-100 p-1">
        <button
          type="button"
          onClick={() =>
            handleTypeChange(
              'income'
            )
          }
          className={`flex-1 rounded-xl px-4 py-2 text-sm font-medium transition ${type === 'income'
            ? 'bg-white text-emerald-600 shadow'
            : 'text-zinc-500'
            }`}
        >
          Receita
        </button>

        <button
          type="button"
          onClick={() =>
            setType('expense')
          }
          className={`flex-1 rounded-xl px-4 py-2 text-sm font-medium transition ${type === 'expense'
            ? 'bg-white text-red-500 shadow'
            : 'text-zinc-500'
            }`}
        >
          Despesa
        </button>
      </div>

      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-700">
              Valor (R$)
            </label>

            <input
              ref={amountInputRef}
              inputMode="numeric"
              type="text"
              value={amount}
              onChange={(e) => {

                const digits =
                  e.target.value.replace(
                    /\D/g,
                    ''
                  )

                if (!digits) {
                  setAmount('')
                  return
                }

                const number =
                  Number(digits) / 100

                setAmount(
                  number.toLocaleString(
                    'pt-BR',
                    {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }
                  )
                )
              }}
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
              placeholder="0,00"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-700">
              Data
            </label>

            <input
              type="date"
              value={transactionDate}
              onChange={(e) =>
                setTransactionDate(
                  e.target.value
                )
              }
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-700">
            Descrição
          </label>

          <input
            type="text"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-violet-500"
            placeholder="Ex: Supermercado"
          />
        </div>

        {type === 'income' ? (
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-700">
              Categoria
            </label>

            <select
              value={incomeCategory}
              onChange={(e) =>
                setIncomeCategory(
                  e.target.value
                )
              }
              className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none transition focus:border-violet-500"
            >
              {incomeCategories.map(
                (category) => (
                  <option
                    key={
                      category.value
                    }
                    value={
                      category.value
                    }
                  >
                    {category.label}
                  </option>
                )
              )}
            </select>
          </div>
        ) : (
          <>
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-700">
                Categoria
              </label>

              <select
                value={
                  primaryCategory
                }
                onChange={(e) =>
                  setPrimaryCategory(
                    e.target.value
                  )
                }
                className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none transition focus:border-violet-500"
              >
                {expenseCategories.map(
                  (category) => (
                    <option
                      key={
                        category.value
                      }
                      value={
                        category.value
                      }
                    >
                      {category.label}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-700">
                Categoria secundária
              </label>

              <select
                value={
                  secondaryCategory
                }
                onChange={(e) =>
                  setSecondaryCategory(
                    e.target.value
                  )
                }
                className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none transition focus:border-violet-500"
              >
                {subcategories.map(
                  (category) => (
                    <option
                      key={
                        category.value
                      }
                      value={
                        category.value
                      }
                    >
                      {category.label}
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="grid gap-4 md:grid-cols-2">

              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">

                <div className="flex items-center gap-3">

                  <button
                    type="button"
                    onClick={() =>
                      setInstallment(
                        !installment
                      )
                    }
                    className={`relative h-7 w-12 rounded-full transition ${installment
                      ? 'bg-violet-600'
                      : 'bg-zinc-300'
                      }`}
                  >

                    <span
                      className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${installment
                        ? 'left-6'
                        : 'left-1'
                        }`}
                    />

                  </button>

                  <span className="text-sm font-medium text-zinc-700">
                    Despesa Parcelada
                  </span>

                </div>

                {installment && (

                  <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">

                    <label className="text-sm font-medium text-zinc-700">
                      Nº de parcelas
                    </label>

                    <input
                      type="number"
                      min="2"
                      required={installment}
                      value={installmentCount}
                      onChange={(e) =>
                        setInstallmentCount(
                          e.target.value
                        )
                      }
                      placeholder="Ex: 3"
                      className="h-10 w-28 rounded-xl border border-zinc-200 px-4 outline-none transition focus:border-violet-500"
                    />
                  </div>

                )}

              </div>
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">

                <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">

                  <button
                    type="button"
                    onClick={() =>
                      setIsCreditCard(
                        !isCreditCard
                      )
                    }
                    className={`relative h-7 w-12 rounded-full transition ${isCreditCard
                      ? 'bg-violet-600'
                      : 'bg-zinc-300'
                      }`}
                  >

                    <span
                      className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${isCreditCard
                        ? 'left-6'
                        : 'left-1'
                        }`}
                    />

                  </button>

                  <span className="text-sm font-medium text-zinc-700">
                    Compra realizada no Crédito
                  </span>

                </div>

              </div>

            </div>
          </>
        )}



        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-2xl bg-violet-600 px-5 py-3 font-medium text-white transition hover:bg-violet-700 disabled:opacity-50"
        >
          {loading
            ? 'Salvando...'
            : 'Adicionar Transação'}
        </button>
      </div>
    </form>
  )
}