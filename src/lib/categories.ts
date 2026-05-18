export type TxType =
  | 'income'
  | 'expense'

export type ExpenseCategory =
  | 'essencial'
  | 'estilo_vida'
  | 'meta'
  | 'imprevisto'

export type ExpenseSubcategory =
  | 'alimentacao'
  | 'assinaturas'
  | 'beleza'
  | 'doacoes'
  | 'educacao'
  | 'espiritualidade'
  | 'hobbies'
  | 'impostos'
  | 'lazer'
  | 'moradia'
  | 'outros'
  | 'presentes'
  | 'reservas'
  | 'saude'
  | 'seguros'
  | 'transporte'
  | 'vestuario'
  | 'viagens'

export type IncomeCategory =
  | 'salary'
  | 'investment'
  | 'other_income'

export type Category =
  | ExpenseCategory
  | IncomeCategory

export const INCOME_CATEGORIES = [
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

export const EXPENSE_CATEGORIES =
  [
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

export const EXPENSE_SUBCATEGORIES =
  [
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
      (c) => [
        c.value,
        c.label,
      ]
    )
  ) as Record<
    ExpenseCategory,
    string
  >

export const CATEGORY_LABEL =
  Object.fromEntries(
    [
      ...INCOME_CATEGORIES,
      ...EXPENSE_SUBCATEGORIES,
    ].map((c) => [
      c.value,
      c.label,
    ])
  ) as Record<
    string,
    string
  >