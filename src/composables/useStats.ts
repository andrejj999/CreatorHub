import { computed } from 'vue'
import { PLATFORM_CONFIG, PLATFORM_ORDER } from '@/constants/platforms'
import { STATUS_CONFIG, STATUS_ORDER } from '@/constants/statuses'
import { useChannelStore } from '@/stores/channelStore'
import { useVideoStore } from '@/stores/videoStore'
import { monthKey, todayISO } from '@/utils/date'

export interface BarItem {
  key: string
  label: string
  value: number
  color: string
  icon?: string
}

const monthLabelFormatter = new Intl.DateTimeFormat('sk-SK', { month: 'short' })

/** Výpočty štatistík nad videami – používa Dashboard aj stránka Štatistiky. */
export function useStats() {
  const videoStore = useVideoStore()
  const channelStore = useChannelStore()

  const publishedVideos = computed(() => videoStore.videosByStatus.published)

  /** Počet zverejnení podľa mesiaca (YYYY-MM → počet), vypočítané jedným prechodom */
  const publishedPerMonth = computed(() => {
    const counts = new Map<string, number>()
    for (const video of publishedVideos.value) {
      if (!video.publishDate) continue
      const key = monthKey(video.publishDate)
      counts.set(key, (counts.get(key) ?? 0) + 1)
    }
    return counts
  })

  const publishedThisMonth = computed(() => publishedPerMonth.value.get(monthKey(todayISO())) ?? 0)

  const inProgressCount = computed(
    () => videoStore.videosByStatus.recording.length + videoStore.videosByStatus.editing.length,
  )

  const goalProgress = computed(() => {
    const goal = channelStore.settings.monthlyGoal
    return goal > 0 ? Math.min(100, Math.round((publishedThisMonth.value / goal) * 100)) : 0
  })

  const statusBars = computed<BarItem[]>(() =>
    STATUS_ORDER.map((status) => ({
      key: status,
      label: STATUS_CONFIG[status].label,
      value: videoStore.videosByStatus[status].length,
      color: STATUS_CONFIG[status].color,
      icon: STATUS_CONFIG[status].icon,
    })),
  )

  const platformBars = computed<BarItem[]>(() => {
    const counts = new Map(PLATFORM_ORDER.map((platform) => [platform, 0]))
    for (const video of videoStore.videos) {
      counts.set(video.platform, (counts.get(video.platform) ?? 0) + 1)
    }
    return PLATFORM_ORDER.map((platform) => ({
      key: platform,
      label: PLATFORM_CONFIG[platform].label,
      value: counts.get(platform) ?? 0,
      color: 'secondary',
      icon: PLATFORM_CONFIG[platform].icon,
    }))
  })

  /** Zverejnené videá za posledných 6 mesiacov (vrátane aktuálneho) */
  const lastSixMonths = computed(() => {
    const now = new Date()
    return Array.from({ length: 6 }, (_, index) => {
      const date = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1)
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
      return {
        key,
        label: monthLabelFormatter.format(date),
        value: publishedPerMonth.value.get(key) ?? 0,
      }
    })
  })

  const averagePerMonth = computed(() => {
    const total = lastSixMonths.value.reduce((sum, month) => sum + month.value, 0)
    return Math.round((total / 6) * 10) / 10
  })

  /** Najčastejšie tagy (top 8) */
  const topTags = computed(() => {
    const counts = new Map<string, number>()
    for (const video of videoStore.videos) {
      for (const tag of video.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'sk'))
      .slice(0, 8)
      .map(([tag, count]) => ({ tag, count }))
  })

  return {
    publishedThisMonth,
    inProgressCount,
    goalProgress,
    statusBars,
    platformBars,
    lastSixMonths,
    averagePerMonth,
    topTags,
  }
}
