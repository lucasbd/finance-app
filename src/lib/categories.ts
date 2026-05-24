export type TxType =
  | 'income'
  | 'expense'

export type CategoryItem = {
  value: string
  label: string
}

export const INCOME_CATEGORIES: CategoryItem[] = [
  {
    value: 'salary',
    label: 'Salário',
  },

  {
    value: 'investment',
    label: 'Investimento',
  },

  {
    value: 'other_income',
    label: 'Outros',
  },
]

export const EXPENSE_CATEGORIES: CategoryItem[] = [
  {
    value: 'essencial',
    label: 'Essencial',
  },

  {
    value: 'estilo_vida',
    label: 'Estilo de vida',
  },

  {
    value: 'meta',
    label: 'Meta',
  },

  {
    value: 'imprevisto',
    label: 'Imprevisto',
  },
]

export const EXPENSE_SUBCATEGORIES: CategoryItem[] = [
  {
    value: 'alimentacao',
    label: 'Alimentação',
  },

  {
    value: 'assinaturas',
    label: 'Assinaturas',
  },

  {
    value: 'beleza',
    label: 'Beleza',
  },

  {
    value: 'doacoes',
    label: 'Doações',
  },

  {
    value: 'educacao',
    label: 'Educação',
  },

  {
    value: 'espiritualidade',
    label: 'Espiritualidade',
  },

  {
    value: 'hobbies',
    label: 'Hobbies',
  },

  {
    value: 'impostos',
    label: 'Impostos',
  },

  {
    value: 'lazer',
    label: 'Lazer',
  },

  {
    value: 'moradia',
    label: 'Moradia',
  },

  {
    value: 'outros',
    label: 'Outros',
  },

  {
    value: 'presentes',
    label: 'Presentes',
  },

  {
    value: 'reservas',
    label: 'Reservas',
  },

  {
    value: 'saude',
    label: 'Saúde',
  },

  {
    value: 'seguros',
    label: 'Seguros',
  },

  {
    value: 'transporte',
    label: 'Transporte',
  },

  {
    value: 'vestuario',
    label: 'Vestuário',
  },

  {
    value: 'viagens',
    label: 'Viagens',
  },
]

export const PRIMARY_LABEL =
  Object.fromEntries(
    EXPENSE_CATEGORIES.map(
      (category) => [
        category.value,
        category.label,
      ]
    )
  ) as Record<
    string,
    string
  >

export const CATEGORY_LABEL =
  Object.fromEntries(
    [
      ...INCOME_CATEGORIES,
      ...EXPENSE_SUBCATEGORIES,
    ].map((category) => [
      category.value,
      category.label,
    ])
  ) as Record<
    string,
    string
  >