import type { Platform } from '@/types/video'

export interface PlatformConfig {
  label: string
  icon: string
}

export const PLATFORM_ORDER: readonly Platform[] = ['youtube', 'shorts', 'stream']

export const PLATFORM_CONFIG: Readonly<Record<Platform, PlatformConfig>> = {
  youtube: { label: 'Video', icon: 'mdi-youtube' },
  shorts: { label: 'Shorts', icon: 'mdi-cellphone-play' },
  stream: { label: 'Stream', icon: 'mdi-broadcast' },
}
