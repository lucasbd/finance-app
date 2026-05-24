import { supabase }
from './supabase'

export type CategoryLimit = {
  id: string

  user_id: string

  category_value: string

  month: string

  limit_amount: number
}

export async function
getCategoryLimits(
  month: string
) {

  const {
    data,
    error,
  } = await supabase

    .from(
      'category_limits'
    )

    .select('*')

    .eq(
      'month',
      month
    )

  if (error) {
    throw error
  }

  return data as
    CategoryLimit[]
}

export async function
upsertCategoryLimit({
  user_id,
  category_value,
  month,
  limit_amount,
}: {

  user_id: string

  category_value: string

  month: string

  limit_amount: number
}) {

  const {
    error,
  } = await supabase

    .from(
      'category_limits'
    )

    .upsert(
      {
        user_id,

        category_value,

        month,

        limit_amount,
      },
      {
        onConflict:
          'user_id,category_value,month',
      }
    )

  if (error) {
    throw error
  }
}

export async function
deleteCategoryLimit(
  id: string
) {

  const {
    error,
  } = await supabase

    .from(
      'category_limits'
    )

    .delete()

    .eq(
      'id',
      id
    )

  if (error) {
    throw error
  }
}