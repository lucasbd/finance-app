import { supabase } from './supabase'

export type TransactionType =
  | 'income'
  | 'expense'

export type CreateTransactionDTO = {
  user_id: string

  type: TransactionType

  title: string

  amount: number

  category: string

  subcategory: string | null

  transaction_date: string

  is_credit_card?: boolean

  is_installment?: boolean

  installment_current?: number | null

  installment_total?: number | null
}

export async function createTransaction(
  data: CreateTransactionDTO
) {
  const { error } = await supabase
    .from('transactions')
    .insert(data)

  if (error) {
    throw error
  }
}

export async function getTransactions() {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .order('created_at', {
      ascending: false,
    },
    )

  if (error) {
    throw error
  }

  return data
}

export async function deleteTransaction(
  id: string
) {
  const { error } = await supabase
    .from('transactions')
    .delete()
    .eq('id', id)

  if (error) {
    throw error
  }
}