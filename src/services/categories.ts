import { supabase }
from './supabase'

import {

  INCOME_CATEGORIES,

  EXPENSE_CATEGORIES,

  EXPENSE_SUBCATEGORIES,

} from '../lib/categories'

export type Category = {
  id: string

  user_id: string

  type: string

  value: string

  label: string

  active: boolean

  monthly_limit:
    number | null

}

export async function
getCategories() {

  const {
    data,
    error,
  } = await supabase

    .from('categories')

    .select('*')

    .eq(
      'active',
      true
    )

    .order(
      'label',
      {
        ascending: true,
      }
    )

  if (error) {
    throw error
  }

  return data as Category[]
}

export async function
seedDefaultCategories(
  userId: string
) {

  const categories = [

    ...INCOME_CATEGORIES.map(
      (category) => ({

        user_id: userId,

        type: 'income',

        value: category.value,

        label: category.label,

      })
    ),

    ...EXPENSE_CATEGORIES.map(
      (category) => ({

        user_id: userId,

        type: 'expense',

        value: category.value,

        label: category.label,

      })
    ),

    ...EXPENSE_SUBCATEGORIES.map(
      (category) => ({

        user_id: userId,

        type: 'subcategory',

        value: category.value,

        label: category.label,

      })
    ),
  ]

  const {
    error,
  } = await supabase

    .from('categories')

    .upsert(
  categories,
  {
    onConflict:
  'user_id,type,value'

  
  }
)

  if (error) {
    throw error
  }
}

// Cria as categorias padrão só se o usuário ainda não tem nenhuma
// (ativa ou desativada). Quem já usa o app não é afetado.
export async function ensureDefaultCategories(
  userId: string
) {

  const { count, error } = await supabase
    .from('categories')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', userId)

  if (error) {
    throw error
  }

  if (count === 0) {
    await seedDefaultCategories(userId)
  }

}

export async function
createCategory({
  userId,
  type,
  value,
  label,
}: {
  userId: string

  type: string

  value: string

  label: string
}) {

  const {
    data: existing,
  } = await supabase

    .from('categories')

    .select('*')

    .eq(
      'user_id',
      userId
    )

    .eq(
      'value',
      value
    )

.eq(
  'type',
  type
)

    .maybeSingle()

  /*
    Categoria existe
  */

  if (existing) {

    /*
      Categoria inativa
      → reativa
    */

    if (
      existing.active ===
      false
    ) {

      const {
        error,
      } = await supabase

        .from('categories')

        .update({
          active: true,
          label,
        })

        .eq(
          'id',
          existing.id
        )

      if (error) {
        throw error
      }

      return
    }

    /*
      Categoria já existe
    */

    throw new Error(
      'Categoria já existe'
    )
  }

  /*
    Categoria nova
  */

  const {
    error,
  } = await supabase

    .from('categories')

    .insert({
      user_id: userId,

      type,

      value,

      label,
    })

  if (error) {
    throw error
  }
}

export async function
updateCategory({
  id,
  userId,
  type,
  label,
  value,
}: {
  id: string

  userId: string

  type: string

  label: string

  value: string
}) {

  /*
    Desativa categoria antiga
  */

  const {
    error: disableError,
  } = await supabase

    .from('categories')

    .update({
      active: false,
    })

    .eq(
      'id',
      id
    )

  if (disableError) {
    throw disableError
  }

  /*
    Verifica se nova categoria
    já existe
  */

  const {
    data: existing,
  } = await supabase

    .from('categories')

    .select('*')

    .eq(
      'user_id',
      userId
    )

    .eq(
      'value',
      value
    )

.eq(
  'type',
  type
)

    .maybeSingle()

  /*
    Categoria já existe
  */

  if (existing) {

    /*
      Reativa categoria
    */

    if (
      existing.active ===
      false
    ) {

      const {
        error,
      } = await supabase

        .from('categories')

        .update({
          active: true,
          label,
        })

        .eq(
          'id',
          existing.id
        )

      if (error) {
        throw error
      }

      return
    }

    throw new Error(
      'Categoria já existe'
    )
  }

  /*
    Cria nova categoria
  */

  const {
    error: insertError,
  } = await supabase

    .from('categories')

    .insert({

      user_id: userId,

      type,

      value,

      label,

      active: true,
    })

  if (insertError) {
    throw insertError
  }
}

export async function
deleteCategory(
  id: string
) {

  const {
    error,
  } = await supabase

    .from('categories')

    .update({
      active: false,
    })

    .eq(
      'id',
      id
    )

  if (error) {
    throw error
  }
}

export async function
updateCategoryLimit({
  id,
  monthly_limit,
}: {
  id: string

  monthly_limit:
    number | null
}) {

  const {
    error,
  } = await supabase

    .from('categories')

    .update({
      monthly_limit,
    })

    .eq(
      'id',
      id
    )

  if (error) {
    throw error
  }
}