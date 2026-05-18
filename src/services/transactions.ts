import { supabase } from './supabase'

export type TransactionType =
  | 'income'
  | 'expense'

export type CreateTransactionDTO = {
  user_id: string

  type: TransactionType

  title: string

  amount: number

  primary_category: string

  secondary_category: string

  transaction_date: string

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
    .order('transaction_date', {
      ascending: false,
    })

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