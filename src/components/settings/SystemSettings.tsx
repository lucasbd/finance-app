import {
  useEffect,
  useState,
}
  from 'react'

import { toast }
  from 'sonner'

import {
  Settings,
  Pencil,
  Trash2,
  Plus,
} from 'lucide-react'


import {

  getCategories,

  seedDefaultCategories,

  createCategory,

  updateCategory,

  deleteCategory,

} from '../../services/categories'

import { useAuth }
  from '../../contexts/AuthContext'

type TableSectionProps = {

  title: string

  type: string

  categories: CategoryItem[]

  onEdit?: (
    category: CategoryItem
  ) => void

  editingCategory?: string | null

  editingValue?: string

  onEditChange?: (
    value: string
  ) => void

  onEditSave?: () => void

  onEditCancel?: () => void

  onAdd?: () => void

  adding?: boolean

  newValue?: string

  onChange?: (
    value: string
  ) => void

  onSave?: () => void

  onCancel?: () => void

  onDelete?: (
    category: {
      id: string

      value: string

      label: string
    }
  ) => void
}



function TableSection({
  title,
  categories,
  onAdd,
  adding,
  newValue,
  onChange,
  onSave,
  onCancel,
  onEdit,
  editingCategory,
  editingValue,
  onEditChange,
  onEditSave,
  onEditCancel,
  onDelete,

}: TableSectionProps) {

  return (

    <div className="rounded-2xl border border-zinc-200">

      <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-200">

        <div>

          <h3 className="text-lg font-semibold text-zinc-900">
            {title}
          </h3>

          <p className="mt-1 text-sm text-zinc-500">
            {categories.length} categorias
          </p>

        </div>

        <button
          onClick={() => {

            if (adding) {
              return
            }

            onAdd?.()
          }}
          className="flex w-full sm:w-auto justify-center items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
        >

          <Plus className="h-4 w-4" />

          Adicionar

        </button>

      </div>

      {categories.some(
        (category) =>
          category.id === editingCategory
      ) && (
          <p className="border-b border-amber-200 bg-amber-50 px-5 py-3 text-sm text-amber-800">
            O novo nome também aparecerá nas transações
            anteriores. Para manter o histórico separado,
            remova esta categoria e crie uma nova.
          </p>
        )}

      <div className="space-y-3 md:hidden">

        {categories.map((category) => (

          <div
            key={category.id}
            className="rounded-2xl border border-zinc-200 p-4"
          >

            <div className="mb-3">

              {editingCategory === category.id ? (

                <input
                  value={editingValue}
                  onChange={(e) =>
                    onEditChange?.(
                      e.target.value
                    )
                  }
                  autoFocus
                  onFocus={(e) => e.target.select()}
                  className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-violet-400"
                />

              ) : (

                <h4 className="font-medium text-zinc-900">
                  {category.label}
                </h4>

              )}

            </div>

            <div className="mb-4">

              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                Ativa
              </span>

            </div>

            <div className="flex justify-end gap-2">

              {editingCategory === category.id ? (

                <>

                  <button
                    onClick={onEditCancel}
                    className="rounded-xl border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100"
                  >
                    Cancelar
                  </button>

                  <button
                    onClick={onEditSave}
                    className="rounded-xl bg-violet-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-violet-700"
                  >
                    Salvar
                  </button>

                </>

              ) : (

                <>

                  <button
                    onClick={() =>
                      onEdit?.(category)
                    }
                    className="rounded-lg p-2 text-zinc-500 transition hover:bg-zinc-100"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() =>
                      onDelete?.(category)
                    }
                    className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                </>

              )}

            </div>

          </div>

        ))}

      </div>

      <div className="hidden w-full overflow-x-auto md:block">

        <table className="w-full min-w-105">

          <thead className="bg-zinc-50">

            <tr>

              <th className="px-5 py-3 text-left text-sm font-semibold text-zinc-600">
                Nome
              </th>

              <th className="px-5 py-3 text-left text-sm font-semibold text-zinc-600">
                Status
              </th>

              <th className="px-5 py-3 text-right text-sm font-semibold text-zinc-600">
                Ações
              </th>

            </tr>

          </thead>

          <tbody>

            {adding && (

              <tr className="border-t border-zinc-100 bg-zinc-50">

                <td className="px-5 py-4">

                  <input
                    value={newValue}
                    onChange={(e) =>
                      onChange?.(
                        e.target.value
                      )
                    }
                    placeholder="Nova categoria"
                    className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-violet-400"
                  />

                </td>

                <td className="px-5 py-4">

                  <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700">

                    Nova

                  </span>

                </td>

                <td className="px-5 py-4">

                  <div className="flex justify-end gap-2">

                    <button
                      onClick={onCancel}
                      className="rounded-xl border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100"
                    >
                      Cancelar
                    </button>

                    <button
                      onClick={onSave}
                      className="rounded-xl bg-violet-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-violet-700"
                    >
                      Salvar
                    </button>

                  </div>

                </td>

              </tr>

            )}

            {categories.map(
              (category) => (

                <tr
                  key={category.value}
                  className="border-t border-zinc-100"
                >

                  <td className="px-5 py-4 text-sm font-medium text-zinc-900">

                    {editingCategory ===
                      category.id ? (

                      <input
                        value={editingValue}
                        onChange={(e) =>
                          onEditChange?.(
                            e.target.value
                          )
                        }
                        autoFocus
                        onFocus={(e) => e.target.select()}
                        className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-violet-400"
                      />

                    ) : (

                      category.label

                    )}

                  </td>

                  <td className="px-5 py-4">

                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">

                      Ativa

                    </span>

                  </td>

                  <td className="px-5 py-4">

                    <div className="flex justify-end gap-2">

                      {editingCategory ===
                        category.id ? (

                        <>

                          <button
                            onClick={onEditCancel}
                            className="rounded-xl border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100"
                          >
                            Cancelar
                          </button>

                          <button
                            onClick={onEditSave}
                            className="rounded-xl bg-violet-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-violet-700"
                          >
                            Salvar
                          </button>

                        </>

                      ) : (

                        <>

                          <button
                            onClick={() =>
                              onEdit?.(category)
                            }
                            className="rounded-lg p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-700"
                          >

                            <Pencil className="h-4 w-4" />

                          </button>

                          <button

                            onClick={() =>
                              onDelete?.(category)
                            }
                            className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />

                          </button>

                        </>

                      )}

                    </div>

                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </div>
  )
}

type CategoryItem = {

  id: string

  value: string

  label: string

  type: string
}

export function SystemSettings() {

  const {
    user,
  } = useAuth()

  const [
    categories,
    setCategories,
  ] = useState<
    CategoryItem[]
  >([])

  const [
    newCategory,
    setNewCategory,
  ] = useState('')

  const [
    addingType,
    setAddingType,
  ] = useState<
    string | null
  >(null)

  const [
    editingCategory,
    setEditingCategory,
  ] = useState<string | null>(
    null
  )

  const [
    editingValue,
    setEditingValue,
  ] = useState('')

  const [
    deletingCategory,
    setDeletingCategory,
  ] = useState<{
    id: string

    label: string
  } | null>(null)

  const [
    loading,
    setLoading,
  ] = useState(true)

  async function
    reloadCategories() {

    const data =
      await getCategories()

    setCategories(data)


  }

  useEffect(() => {

    async function
      loadCategories() {

      try {

        const data =
          await getCategories()

        if (
          data.length === 0 &&
          user
        ) {

          await seedDefaultCategories(
            user.id
          )

          await reloadCategories()

          return
        }

        await reloadCategories()

      } catch (error) {

        console.error(error)

        toast.error(
          'Erro ao carregar categorias'
        )

      } finally {

        setLoading(false)
      }
    }

    loadCategories()

  }, [user])

  if (loading) {

    return (

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">

        <p className="text-sm text-zinc-500">
          Carregando categorias...
        </p>

      </div>
    )
  }

  return (

    <div className="space-y-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">

      <div className="flex items-center gap-3">

        <Settings className="h-5 w-5 text-zinc-500" />

        <h2 className="text-xl font-semibold text-zinc-900">
          Sistema
        </h2>

      </div>

      <TableSection
        title="Categorias de Receita"
        type="income"
        categories={
          categories.filter(
            (category) =>
              category.type ===
              'income'
          )
        }

        adding={
          addingType ===
          'income'
        }

        newValue={newCategory}

        onChange={setNewCategory}

        onAdd={() => {
          setAddingType(
            'income'
          )
        }}

        onCancel={() => {

          setAddingType(null)

          setNewCategory('')
        }}

        onSave={async () => {

          if (
            !newCategory.trim()
          ) {

            toast.error(
              'Informe o nome da categoria'
            )

            return
          }

          try {

            if (!user) {
              return
            }

            await createCategory({

              userId: user.id,

              type: 'income',

              label:
                newCategory,
            })

            await reloadCategories()

            toast.success(
              'Categoria adicionada'
            )

          } catch (error) {

            console.error(error)

            toast.error(

              error instanceof Error
                ? error.message
                : 'Erro ao criar categoria'
            )

          } finally {

            setNewCategory('')

            setAddingType(null)
          }
        }}

        editingCategory={
          editingCategory
        }

        editingValue={
          editingValue
        }

        onEdit={(category) => {

          setEditingCategory(
            category.id
          )

          setEditingValue(
            category.label
          )
        }}

        onEditChange={
          setEditingValue
        }

        onEditCancel={() => {

          setEditingCategory(
            null
          )

          setEditingValue('')
        }}

        onEditSave={async () => {

          if (
            !editingValue.trim()
          ) {

            toast.error(
              'Informe o nome da categoria'
            )

            return
          }

          const category =
            categories.find(
              (item) =>
                item.id ===
                editingCategory
            )

          if (!category) {
            return
          }

          try {

            if (!user) {
              return
            }

            await updateCategory({

              id: category.id,

              userId: user.id,

              type: 'income',

              label: editingValue,

            })

            await reloadCategories()

            toast.success(
              'Categoria atualizada'
            )

          } catch (error) {

            console.error(error)

            toast.error(
              error instanceof Error
                ? error.message
                : 'Erro ao atualizar categoria'
            )
          }

          setEditingCategory(
            null
          )

          setEditingValue('')
        }}

        onDelete={(category) => {

          setDeletingCategory({
            id: category.id,
            label: category.label,
          })
        }}
      />

      <TableSection
        title="Categorias de Despesa"

        type="expense"

        categories={
          categories.filter(
            (category) =>
              category.type ===
              'expense'
          )
        }

        adding={
          addingType ===
          'expense'
        }

        newValue={newCategory}

        onAdd={() => {

          setAddingType(
            'expense'
          )
        }}

        onChange={
          setNewCategory
        }

        onCancel={() => {

          setAddingType(null)

          setNewCategory('')
        }}

        onSave={async () => {

          if (
            !newCategory.trim()
          ) {

            toast.error(
              'Informe o nome da categoria'
            )

            return
          }

          try {

            if (!user) {
              return
            }

            await createCategory({

              userId: user.id,

              type: 'expense',



              label:
                newCategory,
            })

            await reloadCategories()

            toast.success(
              'Categoria adicionada'
            )

          } catch (error) {

            console.error(error)

            toast.error(
              error instanceof Error
                ? error.message
                : 'Erro ao criar categoria'
            )

          } finally {

            setNewCategory('')

            setAddingType(null)
          }
        }}

        editingCategory={editingCategory}

        editingValue={editingValue}

        onEdit={(category) => {

          setEditingCategory(
            category.id
          )

          setEditingValue(
            category.label
          )
        }}

        onEditChange={
          setEditingValue
        }

        onEditCancel={() => {

          setEditingCategory(null)

          setEditingValue('')
        }}

        onEditSave={async () => {

          if (
            !editingValue.trim()
          ) {

            toast.error(
              'Informe o nome da categoria'
            )

            return
          }

          const category =
            categories.find(
              (item) =>
                item.id ===
                editingCategory
            )

          if (!category || !user) {
            return
          }

          try {

            await updateCategory({

              id: category.id,

              userId: user.id,

              type: 'expense',

              label:
                editingValue,

            })

            await reloadCategories()

            toast.success(
              'Categoria atualizada'
            )

          } catch (error) {

            console.error(error)

            toast.error(
              error instanceof Error
                ? error.message
                : 'Erro ao atualizar categoria'
            )

          } finally {

            setEditingCategory(null)

            setEditingValue('')
          }
        }}

        onDelete={(category) => {

          setDeletingCategory({
            id: category.id,
            label: category.label,
          })
        }}
      />

      <TableSection
        title="Subcategorias"

        type="subcategory"

        categories={
          categories.filter(
            (category) =>
              category.type ===
              'subcategory'
          )
        }

        adding={
          addingType ===
          'subcategory'
        }

        newValue={newCategory}

        onAdd={() => {

          setAddingType(
            'subcategory'
          )
        }}

        onChange={
          setNewCategory
        }

        onCancel={() => {

          setAddingType(null)

          setNewCategory('')
        }}

        onSave={async () => {

          if (
            !newCategory.trim()
          ) {

            toast.error(
              'Informe o nome da subcategoria'
            )

            return
          }

          try {

            if (!user) {
              return
            }

            await createCategory({

              userId: user.id,

              type: 'subcategory',



              label:
                newCategory,
            })

            await reloadCategories()

            toast.success(
              'Subcategoria adicionada'
            )

          } catch (error) {

            console.error(error)

            toast.error(
              error instanceof Error
                ? error.message
                : 'Erro ao criar subcategoria'
            )

          } finally {

            setNewCategory('')

            setAddingType(null)
          }
        }}

        editingCategory={editingCategory}

        editingValue={editingValue}

        onEdit={(category) => {

          setEditingCategory(
            category.id
          )

          setEditingValue(
            category.label
          )
        }}

        onEditChange={
          setEditingValue
        }

        onEditCancel={() => {

          setEditingCategory(null)

          setEditingValue('')
        }}

        onEditSave={async () => {

          if (
            !editingValue.trim()
          ) {

            toast.error(
              'Informe o nome da subcategoria'
            )

            return
          }

          const category =
            categories.find(
              (item) =>
                item.id ===
                editingCategory
            )

          if (!category || !user) {
            return
          }

          try {

            await updateCategory({

              id: category.id,

              userId: user.id,

              type: 'subcategory',

              label:
                editingValue,


            })

            await reloadCategories()

            toast.success(
              'Subcategoria atualizada'
            )

          } catch (error) {

            console.error(error)

            toast.error(
              error instanceof Error
                ? error.message
                : 'Erro ao atualizar subcategoria'
            )
          }

          setEditingCategory(null)

          setEditingValue('')
        }}

        onDelete={(category) => {

          setDeletingCategory({
            id: category.id,
            label: category.label,
          })
        }}
      />

      {deletingCategory && (

        <div
          className="
      fixed inset-0 z-50
      flex items-center justify-center
      bg-black/40
      backdrop-blur-sm
    "
        >

          <div
            className="
        w-full max-w-md
        rounded-3xl
        bg-white
        p-6
        shadow-2xl
      "
          >

            <h3
              className="
          text-xl
          font-semibold
          text-zinc-900
        "
            >
              Remover categoria?
            </h3>

            <p
              className="
          mt-3
          text-sm
          leading-relaxed
          text-zinc-500
        "
            >
              Deseja remover a categoria abaixo?
            </p>

            <p
              className="
          mt-4
          rounded-2xl
          bg-zinc-100
          px-4
          py-3
          text-sm
          font-medium
          text-zinc-800
        "
            >
              {deletingCategory.label}
            </p>

            <div
              className="
          mt-6
          flex
          justify-end
          gap-3
        "
            >

              <button
                onClick={() => {

                  setDeletingCategory(
                    null
                  )
                }}

                className="
            rounded-2xl
            border
            border-zinc-200
            px-4
            py-2
            font-medium
            text-zinc-700
            transition
            hover:bg-zinc-100
          "
              >
                Cancelar
              </button>

              <button
                onClick={async () => {

                  try {

                    await deleteCategory(
                      deletingCategory.id
                    )

                    await reloadCategories()

                    toast.success(
                      'Categoria removida'
                    )

                  } catch (error) {

                    console.error(error)

                    toast.error(
                      'Erro ao remover categoria'
                    )

                  } finally {

                    setDeletingCategory(
                      null
                    )
                  }
                }}

                className="
            rounded-2xl
            bg-red-600
            px-4
            py-2
            font-medium
            text-white
            transition
            hover:bg-red-700
          "
              >
                Remover
              </button>

            </div>

          </div>

        </div>
      )}
    </div>
  )
}