import type { ThumbnailColor } from '@/types/video'

export const THUMBNAIL_COLORS: readonly ThumbnailColor[] = [
  'sunset',
  'ocean',
  'neon',
  'forest',
  'ember',
  'galaxy',
]

/** CSS prechody pre generované náhľady videí */
export const THUMBNAIL_GRADIENTS: Readonly<Record<ThumbnailColor, string>> = {
  sunset: 'linear-gradient(135deg, #ff7a59 0%, #ff3d68 55%, #b4236c 100%)',
  ocean: 'linear-gradient(135deg, #22d3ee 0%, #3b82f6 55%, #1e3a8a 100%)',
  neon: 'linear-gradient(135deg, #a3e635 0%, #10b981 50%, #0f766e 100%)',
  forest: 'linear-gradient(135deg, #34d399 0%, #047857 60%, #064e3b 100%)',
  ember: 'linear-gradient(135deg, #fbbf24 0%, #f97316 50%, #b91c1c 100%)',
  galaxy: 'linear-gradient(135deg, #c084fc 0%, #8b5cf6 45%, #312e81 100%)',
}
