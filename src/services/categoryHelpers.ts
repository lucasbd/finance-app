import type {
  Category,
} from './categories'

export function getCategoryLabel(
  categories: Category[],
  value: string
) {

  const category =
    categories.find(
      (item) =>
        item.value === value
    )

  return (
    category?.label || value
  )

}