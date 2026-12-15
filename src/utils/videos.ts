import { STATUS_ORDER } from '@/constants/statuses'
import type { Video, VideoDraft, VideoStatus } from '@/types/video'

/**
 * Rozdelí videá podľa fázy jedným prechodom poľom – O(n).
 * Používa ju store aj kanban tabuľa (po filtrovaní).
 */
export function groupByStatus(videos: readonly Video[]): Record<VideoStatus, Video[]> {
  const groups = Object.fromEntries(STATUS_ORDER.map((status) => [status, []])) as unknown as Record<
    VideoStatus,
    Video[]
  >
  for (const video of videos) {
    groups[video.status].push(video)
  }
  return groups
}

/** Zoradí videá podľa dátumu zverejnenia (bez dátumu idú na koniec). */
export function sortByPublishDate(videos: readonly Video[]): Video[] {
  return [...videos].sort((a, b) => {
    if (a.publishDate === b.publishDate) return a.title.localeCompare(b.title, 'sk')
    if (!a.publishDate) return 1
    if (!b.publishDate) return -1
    return a.publishDate.localeCompare(b.publishDate)
  })
}

export function createEmptyDraft(overrides: Partial<VideoDraft> = {}): VideoDraft {
  return {
    title: '',
    description: '',
    status: 'idea',
    platform: 'youtube',
    tags: [],
    publishDate: null,
    thumbnailColor: 'sunset',
    ...overrides,
  }
}

/** Vytvorí z videa kópiu údajov pre formulár (polia sú skopírované, nie zdieľané). */
export function toDraft(video: Video): VideoDraft {
  return {
    title: video.title,
    description: video.description,
    status: video.status,
    platform: video.platform,
    tags: [...video.tags],
    publishDate: video.publishDate,
    thumbnailColor: video.thumbnailColor,
  }
}

/** Upraví tag do jednotného tvaru – malé písmená, bez medzier na okrajoch. */
export function normalizeTag(tag: string): string {
  return tag.trim().toLowerCase().replace(/\s+/g, ' ')
}
