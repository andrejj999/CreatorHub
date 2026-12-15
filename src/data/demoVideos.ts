import type { Video, VideoDraft } from '@/types/video'
import { addDays, todayISO } from '@/utils/date'

/**
 * Ukážkové dáta pre prvé spustenie. Dátumy sa počítajú relatívne k dnešku,
 * takže kalendár a dashboard majú vždy aktuálny obsah.
 */
interface DemoVideo extends Omit<VideoDraft, 'publishDate'> {
  /** posun v dňoch od dneška, null = bez dátumu */
  dayOffset: number | null
}

const DEMO_VIDEOS: DemoVideo[] = [
  {
    title: 'Najlepšie momenty týždňa – highlights',
    description: 'Zostrih najlepších akcií zo streamov za posledný týždeň. Do intra dať najvtipnejší moment.',
    status: 'editing',
    platform: 'youtube',
    tags: ['highlights', 'gaming'],
    thumbnailColor: 'ember',
    dayOffset: 2,
  },
  {
    title: 'Celovečerný stream s divákmi',
    description: 'Hranie s komunitou a Q&A. Pripraviť overlay a anketu na ďalšiu hru.',
    status: 'recording',
    platform: 'stream',
    tags: ['stream', 'komunita'],
    thumbnailColor: 'galaxy',
    dayOffset: 1,
  },
  {
    title: 'Návod pre začiatočníkov – kompletný guide',
    description: 'Základy, nastavenia a tipy pre nových hráčov. Rozdeliť na kapitoly, nech sa dá ľahko preskakovať.',
    status: 'idea',
    platform: 'youtube',
    tags: ['guide', 'tips'],
    thumbnailColor: 'ocean',
    dayOffset: null,
  },
  {
    title: 'Top 5 chýb, ktoré robí každý nováčik',
    description: 'Ukázať na klipoch od divákov. Vyzbierať ich cez Discord.',
    status: 'idea',
    platform: 'youtube',
    tags: ['tips', 'gaming'],
    thumbnailColor: 'sunset',
    dayOffset: null,
  },
  {
    title: 'Trik, ktorý ti zmení hru – za 60 sekúnd',
    description: 'Krátke vertikálne video s jedným užitočným tipom.',
    status: 'recording',
    platform: 'shorts',
    tags: ['shorts', 'tips'],
    thumbnailColor: 'neon',
    dayOffset: 4,
  },
  {
    title: 'Reakcia na novú aktualizáciu',
    description: 'Prejsť zoznam zmien a ohodnotiť, čo je dobré a čo nie.',
    status: 'idea',
    platform: 'stream',
    tags: ['update', 'reakcia'],
    thumbnailColor: 'forest',
    dayOffset: 9,
  },
  {
    title: 'Porovnanie dvoch najpopulárnejších hier',
    description: 'Porovnanie hrateľnosti, grafiky a zábavnosti. Na konci anketa pre divákov.',
    status: 'editing',
    platform: 'youtube',
    tags: ['versus', 'gaming'],
    thumbnailColor: 'galaxy',
    dayOffset: 7,
  },
  {
    title: 'Najvtipnejší moment zo streamu',
    description: 'Krátky klip zo streamu.',
    status: 'published',
    platform: 'shorts',
    tags: ['funny', 'shorts'],
    thumbnailColor: 'sunset',
    dayOffset: -3,
  },
  {
    title: 'Môj setup – myš, klávesnica, mikrofón',
    description: 'Predstavenie vybavenia, na ktorom nahrávam a streamujem.',
    status: 'published',
    platform: 'youtube',
    tags: ['setup', 'tech'],
    thumbnailColor: 'ocean',
    dayOffset: -8,
  },
  {
    title: 'Late night chill stream',
    description: 'Pokojný stream s divákmi a Q&A.',
    status: 'published',
    platform: 'stream',
    tags: ['stream', 'chill'],
    thumbnailColor: 'forest',
    dayOffset: -12,
  },
  {
    title: 'Prvý stream na kanáli',
    description: 'Úplne prvý stream – zostrih najlepších momentov.',
    status: 'published',
    platform: 'stream',
    tags: ['stream', 'milestone'],
    thumbnailColor: 'ember',
    dayOffset: -34,
  },
  {
    title: 'Ako začať streamovať – OBS tutorial',
    description: 'Nastavenie OBS krok za krokom.',
    status: 'published',
    platform: 'youtube',
    tags: ['guide', 'tech'],
    thumbnailColor: 'neon',
    dayOffset: -48,
  },
  {
    title: 'Reakcia na 1000 odberateľov',
    description: 'Shorts s poďakovaním komunite.',
    status: 'published',
    platform: 'shorts',
    tags: ['shorts', 'milestone'],
    thumbnailColor: 'galaxy',
    dayOffset: -66,
  },
]

export function createDemoVideos(): Video[] {
  const today = todayISO()
  const createdAt = new Date().toISOString()

  return DEMO_VIDEOS.map(({ dayOffset, ...draft }) => ({
    ...draft,
    tags: [...draft.tags],
    id: crypto.randomUUID(),
    publishDate: dayOffset === null ? null : addDays(today, dayOffset),
    createdAt,
    updatedAt: createdAt,
  }))
}
