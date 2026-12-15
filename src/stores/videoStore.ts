import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { createDemoVideos } from '@/data/demoVideos'
import { videoRepository } from '@/repositories'
import type { Video, VideoDraft, VideoStatus } from '@/types/video'
import { todayISO } from '@/utils/date'
import { groupByStatus, sortByPublishDate } from '@/utils/videos'

/**
 * Store so všetkými videami (setup syntax = Composition API).
 * Komponenty menia dáta výhradne cez akcie tohto store-u.
 */
export const useVideoStore = defineStore('videos', () => {
  // ---------- STATE ----------
  const videos = ref<Video[]>(videoRepository.load() ?? createDemoVideos())

  // ---------- GETTERS ----------
  /** Mapa id → video pre rýchle vyhľadanie O(1) namiesto Array.find O(n). */
  const videoMap = computed(() => new Map(videos.value.map((video) => [video.id, video])))

  const videosByStatus = computed(() => groupByStatus(videos.value))

  const totalCount = computed(() => videos.value.length)

  /** Všetky použité tagy bez duplicít, zoradené abecedne. */
  const allTags = computed(() =>
    [...new Set(videos.value.flatMap((video) => video.tags))].sort((a, b) => a.localeCompare(b, 'sk')),
  )

  /** Naplánované, zatiaľ nezverejnené videá od dneška, zoradené podľa dátumu. */
  const upcomingUploads = computed(() => {
    const today = todayISO()
    return sortByPublishDate(
      videos.value.filter(
        (video) => video.status !== 'published' && video.publishDate !== null && video.publishDate >= today,
      ),
    )
  })

  function getById(id: string): Video | undefined {
    return videoMap.value.get(id)
  }

  // ---------- ACTIONS ----------
  function persist(): void {
    videoRepository.save(videos.value)
  }

  function addVideo(draft: VideoDraft): Video {
    const now = new Date().toISOString()
    const video: Video = {
      ...draft,
      tags: [...draft.tags],
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    }
    videos.value.push(video)
    persist()
    return video
  }

  function updateVideo(id: string, draft: VideoDraft): boolean {
    const video = videoMap.value.get(id)
    if (!video) return false

    Object.assign(video, { ...draft, tags: [...draft.tags], updatedAt: new Date().toISOString() })
    persist()
    return true
  }

  function moveVideo(id: string, status: VideoStatus): void {
    const video = videoMap.value.get(id)
    if (!video || video.status === status) return

    video.status = status
    // Zverejnené video bez dátumu dostane dnešný dátum
    if (status === 'published' && !video.publishDate) {
      video.publishDate = todayISO()
    }
    video.updatedAt = new Date().toISOString()
    persist()
  }

  function deleteVideo(id: string): void {
    videos.value = videos.value.filter((video) => video.id !== id)
    persist()
  }

  function resetToDemo(): void {
    videos.value = createDemoVideos()
    persist()
  }

  function clearAll(): void {
    videos.value = []
    persist()
  }

  return {
    videos,
    videosByStatus,
    totalCount,
    allTags,
    upcomingUploads,
    getById,
    addVideo,
    updateVideo,
    moveVideo,
    deleteVideo,
    resetToDemo,
    clearAll,
  }
})
