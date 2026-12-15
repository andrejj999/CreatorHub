import type { VideoStatus } from '@/types/video'

export interface StatusConfig {
  label: string
  description: string
  /** Názov farby z Vuetify témy (definované v plugins/vuetify.ts) */
  color: string
  icon: string
}

/**
 * Poradie fáz tvorby. Nová fáza sa pridá len sem a do STATUS_CONFIG –
 * komponenty sa nemusia meniť (Open/Closed princíp).
 */
export const STATUS_ORDER: readonly VideoStatus[] = ['idea', 'recording', 'editing', 'published']

export const STATUS_CONFIG: Readonly<Record<VideoStatus, StatusConfig>> = {
  idea: {
    label: 'Nápad',
    description: 'Témy, ktoré ešte len čakajú na spracovanie',
    color: 'status-idea',
    icon: 'mdi-lightbulb-on-outline',
  },
  recording: {
    label: 'Nahrávanie',
    description: 'Videá, ktoré sa práve natáčajú',
    color: 'status-recording',
    icon: 'mdi-video-outline',
  },
  editing: {
    label: 'Strih',
    description: 'Videá v postprodukcii',
    color: 'status-editing',
    icon: 'mdi-movie-edit-outline',
  },
  published: {
    label: 'Zverejnené',
    description: 'Hotové a publikované videá',
    color: 'status-published',
    icon: 'mdi-check-circle-outline',
  },
}

/** Vráti nasledujúcu fázu alebo null, ak je video už v poslednej fáze. */
export function getNextStatus(status: VideoStatus): VideoStatus | null {
  const index = STATUS_ORDER.indexOf(status)
  return STATUS_ORDER[index + 1] ?? null
}

/** Vráti predchádzajúcu fázu alebo null, ak je video v prvej fáze. */
export function getPreviousStatus(status: VideoStatus): VideoStatus | null {
  const index = STATUS_ORDER.indexOf(status)
  return index > 0 ? (STATUS_ORDER[index - 1] ?? null) : null
}

/** Položky pre v-select vo formulári */
export const STATUS_ITEMS = STATUS_ORDER.map((value) => ({
  value,
  title: STATUS_CONFIG[value].label,
}))
