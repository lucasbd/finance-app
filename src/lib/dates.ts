// Todas as datas do app são texto no formato AAAA-MM-DD.
// Aqui a gente trabalha com os NÚMEROS do texto, e não com new Date(texto),
// para o fuso horário nunca mudar o dia.

function pad(numero: number) {
  return String(numero).padStart(2, '0')
}

// Monta "AAAA-MM-DD" a partir de números
export function toDateString(
  year: number,
  month: number,
  day: number
) {
  return `${year}-${pad(month)}-${pad(day)}`
}

// Converte um Date em "AAAA-MM-DD" usando o fuso LOCAL
export function formatLocalDate(date: Date) {
  return toDateString(
    date.getFullYear(),
    date.getMonth() + 1,
    date.getDate()
  )
}

// Soma meses a uma data "AAAA-MM-DD".
// Se o dia não existe no mês de destino, usa o último dia
// (31/01 + 1 mês = 28/02, e não 03/03).
export function addMonthsToDateString(
  dateString: string,
  months: number
) {
  const [year, month, day] =
    dateString.split('-').map(Number)

  // Conta os meses como uma régua única, para não precisar
  // tratar a virada de ano com vários "if"
  const totalMonths =
    year * 12 + (month - 1) + months

  const newYear = Math.floor(totalMonths / 12)
  const newMonth = (totalMonths % 12) + 1

  // Dia 0 do mês seguinte = último dia deste mês
  const lastDay = new Date(
    newYear,
    newMonth,
    0
  ).getDate()

  return toDateString(
    newYear,
    newMonth,
    Math.min(day, lastDay)
  )
}