import { supabase } from './supabase'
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
  monthly_limit: number | null
}

export async function getCategories() {

  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('active', true)
    .order('label', { ascending: true })

  if (error) {
    throw error
  }

  return data as Category[]

}

// Todas as categorias, inclusive as removidas.
// Será usada no P8b, para mostrar o nome em transações antigas.
export async function getAllCategories() {

  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('label', { ascending: true })

  if (error) {
    throw error
  }

  return data as Category[]

}

export async function seedDefaultCategories(
  userId: string
) {

  const categories = [
    ...INCOME_CATEGORIES.map((category) => ({
      user_id: userId,
      type: 'income',
      value: category.value,
      label: category.label,
    })),
    ...EXPENSE_CATEGORIES.map((category) => ({
      user_id: userId,
      type: 'expense',
      value: category.value,
      label: category.label,
    })),
    ...EXPENSE_SUBCATEGORIES.map((category) => ({
      user_id: userId,
      type: 'subcategory',
      value: category.value,
      label: category.label,
    })),
  ]

  const { error } = await supabase
    .from('categories')
    .upsert(categories, {
      onConflict: 'user_id,type,value',
    })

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

// ---------- Nomes e códigos ----------

// Tira espaços extras das pontas e do meio
function cleanLabel(label: string) {
  return label.replace(/\s+/g, ' ').trim()
}

// Para comparar nomes sem diferenciar maiúsculas, acentos e espaços
function normalizeLabel(label: string) {
  return cleanLabel(label)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

// Gera o código interno a partir do nome ("Saúde e Bem-estar" -> "saude_e_bem_estar")
function slugify(label: string) {
  const slug = label
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')

  return slug || 'categoria'
}

// Garante um código que ainda não foi usado ("lazer", "lazer_2", "lazer_3"...)
function uniqueValue(base: string, taken: string[]) {

  if (!taken.includes(base)) {
    return base
  }

  let number = 2

  while (taken.includes(`${base}_${number}`)) {
    number++
  }

  return `${base}_${number}`

}

// Todas as categorias de um tipo, ativas e removidas
async function getCategoriesOfType(
  userId: string,
  type: string
) {

  const { data, error } = await supabase
    .from('categories')
    .select('id, value, label, active')
    .eq('user_id', userId)
    .eq('type', type)

  if (error) {
    throw error
  }

  return data as Pick<
    Category,
    'id' | 'value' | 'label' | 'active'
  >[]

}

// ---------- Criar, renomear e remover ----------

export async function createCategory({
  userId,
  type,
  label,
}: {
  userId: string
  type: string
  label: string
}) {

  const newLabel = cleanLabel(label)

  if (!newLabel) {
    throw new Error('Informe o nome da categoria')
  }

  const list = await getCategoriesOfType(userId, type)
  const name = normalizeLabel(newLabel)

  // 1. Já existe uma categoria ATIVA com esse nome
  const activeMatch = list.find(
    (category) =>
      category.active &&
      normalizeLabel(category.label) === name
  )

  if (activeMatch) {
    throw new Error('Já existe uma categoria com esse nome')
  }

  // 2. Existe uma categoria REMOVIDA com esse nome: reativa
  //    (as transações antigas dela voltam a ficar juntas)
  const removedMatch = list.find(
    (category) =>
      !category.active &&
      normalizeLabel(category.label) === name
  )

  if (removedMatch) {

    const { error } = await supabase
      .from('categories')
      .update({ active: true, label: newLabel })
      .eq('id', removedMatch.id)

    if (error) {
      throw error
    }

    return

  }

  // 3. Categoria nova, com um código que ainda não existe
  const value = uniqueValue(
    slugify(newLabel),
    list.map((category) => category.value)
  )

  const { error } = await supabase
    .from('categories')
    .insert({
      user_id: userId,
      type,
      value,
      label: newLabel,
      active: true,
    })

  if (error) {
    throw error
  }

}

// Renomear muda SÓ o nome exibido.
// O código (value) continua o mesmo, então transações,
// limites e relatórios continuam ligados à categoria.
export async function updateCategory({
  id,
  userId,
  type,
  label,
}: {
  id: string
  userId: string
  type: string
  label: string
}) {

  const newLabel = cleanLabel(label)

  if (!newLabel) {
    throw new Error('Informe o nome da categoria')
  }

  const list = await getCategoriesOfType(userId, type)
  const name = normalizeLabel(newLabel)

  // Outra categoria ATIVA já usa esse nome? Recusa sem mudar nada.
  const conflict = list.some(
    (category) =>
      category.id !== id &&
      category.active &&
      normalizeLabel(category.label) === name
  )

  if (conflict) {
    throw new Error('Já existe uma categoria com esse nome')
  }

  const { error } = await supabase
    .from('categories')
    .update({ label: newLabel })
    .eq('id', id)

  if (error) {
    throw error
  }

}

export async function deleteCategory(id: string) {

  const { error } = await supabase
    .from('categories')
    .update({ active: false })
    .eq('id', id)

  if (error) {
    throw error
  }

}

export async function updateCategoryLimit({
  id,
  monthly_limit,
}: {
  id: string
  monthly_limit: number | null
}) {

  const { error } = await supabase
    .from('categories')
    .update({ monthly_limit })
    .eq('id', id)

  if (error) {
    throw error
  }

}