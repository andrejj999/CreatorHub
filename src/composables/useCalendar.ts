import { computed, ref } from 'vue'
import { toISODate, todayISO } from '@/utils/date'

export interface CalendarDay {
  iso: string
  dayOfMonth: number
  inCurrentMonth: boolean
  isToday: boolean
  isWeekend: boolean
}

export const WEEKDAY_LABELS = ['Po', 'Ut', 'St', 'Št', 'Pi', 'So', 'Ne'] as const

const monthFormatter = new Intl.DateTimeFormat('sk-SK', { month: 'long', year: 'numeric' })

/** Logika mesačného kalendára – mriežka 6 × 7 dní začínajúca pondelkom. */
export function useCalendar() {
  const now = new Date()
  const currentMonth = ref(new Date(now.getFullYear(), now.getMonth(), 1))

  const monthLabel = computed(() => {
    const label = monthFormatter.format(currentMonth.value)
    return label.charAt(0).toUpperCase() + label.slice(1)
  })

  /** Kľúč zobrazeného mesiaca YYYY-MM */
  const monthKey = computed(() => toISODate(currentMonth.value).slice(0, 7))

  const days = computed<CalendarDay[]>(() => {
    const first = currentMonth.value
    // getDay(): 0 = nedeľa → prepočet tak, aby pondelok bol 0
    const offset = (first.getDay() + 6) % 7
    const start = new Date(first.getFullYear(), first.getMonth(), 1 - offset)
    const today = todayISO()

    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index)
      const iso = toISODate(date)
      const weekday = (date.getDay() + 6) % 7
      return {
        iso,
        dayOfMonth: date.getDate(),
        inCurrentMonth: date.getMonth() === first.getMonth(),
        isToday: iso === today,
        isWeekend: weekday >= 5,
      }
    })
  })

  function shiftMonth(delta: number): void {
    const date = currentMonth.value
    currentMonth.value = new Date(date.getFullYear(), date.getMonth() + delta, 1)
  }

  function goToToday(): void {
    const today = new Date()
    currentMonth.value = new Date(today.getFullYear(), today.getMonth(), 1)
  }

  return {
    monthLabel,
    monthKey,
    days,
    nextMonth: () => shiftMonth(1),
    previousMonth: () => shiftMonth(-1),
    goToToday,
  }
}
