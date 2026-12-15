/** Fáza, v ktorej sa video nachádza (stĺpce kanban tabule). */
export type VideoStatus = 'idea' | 'recording' | 'editing' | 'published'

/** Typ obsahu – bežné video, YouTube Shorts alebo živý stream. */
export type Platform = 'youtube' | 'shorts' | 'stream'

/** Farebný prechod, ktorým sa vykreslí náhľad (thumbnail) videa. */
export type ThumbnailColor = 'sunset' | 'ocean' | 'neon' | 'forest' | 'ember' | 'galaxy'

export interface Video {
  id: string
  title: string
  description: string
  status: VideoStatus
  platform: Platform
  tags: string[]
  /** Dátum zverejnenia vo formáte YYYY-MM-DD alebo null, ak ešte nie je naplánovaný. */
  publishDate: string | null
  thumbnailColor: ThumbnailColor
  createdAt: string
  updatedAt: string
}

/** Údaje, ktoré používateľ vypĺňa vo formulári (bez systémových polí). */
export type VideoDraft = Omit<Video, 'id' | 'createdAt' | 'updatedAt'>
