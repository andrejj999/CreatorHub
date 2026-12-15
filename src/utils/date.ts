/**
 * Pomocné funkcie pre prácu s dátumami.
 * Dátumy ukladáme ako reťazec YYYY-MM-DD (lokálny čas), aby sa dali jednoducho
 * porovnávať a nevznikali posuny pri prepočte na UTC.
 */

const pad = (value: number): string => String(value).padStart(2, '0')

export function toISODate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function parseISODate(iso: string): Date {
  const [year = 0, month = 1, day = 1] = iso.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function todayISO(): string {
  return toISODate(new Date())
}

export function addDays(iso: string, days: number): string {
  const date = parseISODate(iso)
  date.setDate(date.getDate() + days)
  return toISODate(date)
}

/** Kľúč mesiaca vo formáte YYYY-MM */
export function monthKey(iso: string): string {
  return iso.slice(0, 7)
}

const longFormatter = new Intl.DateTimeFormat('sk-SK', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const shortFormatter = new Intl.DateTimeFormat('sk-SK', {
  day: 'numeric',
  month: 'short',
})

export function formatDate(iso: string): string {
  return longFormatter.format(parseISODate(iso))
}

export function formatShortDate(iso: string): string {
  return shortFormatter.format(parseISODate(iso))
}

/** Počet dní medzi dneškom a daným dátumom (záporné číslo = v minulosti). */
export function daysFromToday(iso: string): number {
  const msPerDay = 24 * 60 * 60 * 1000
  return Math.round((parseISODate(iso).getTime() - parseISODate(todayISO()).getTime()) / msPerDay)
}

/** Ľudsky čitateľný relatívny čas po slovensky, napr. "o 3 dni", "pred 5 dňami". */
export function formatRelative(iso: string): string {
  const diff = daysFromToday(iso)
  if (diff === 0) return 'dnes'
  if (diff === 1) return 'zajtra'
  if (diff === -1) return 'včera'

  const abs = Math.abs(diff)
  if (diff > 0) {
    return abs <= 4 ? `o ${abs} dni` : `o ${abs} dní`
  }
  return `pred ${abs} dňami`
}
