<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import PageHeader from '@/components/PageHeader.vue'
import VideoForm from '@/components/VideoForm.vue'
import { STATUS_ORDER } from '@/constants/statuses'
import { useUiStore } from '@/stores/uiStore'
import { useVideoStore } from '@/stores/videoStore'
import type { VideoDraft, VideoStatus } from '@/types/video'
import { createEmptyDraft } from '@/utils/videos'

const route = useRoute()
const router = useRouter()
const videoStore = useVideoStore()
const uiStore = useUiStore()

/**
 * Počiatočné hodnoty sa dajú predvyplniť cez query parametre,
 * napr. /video/nove?status=editing&date=2026-12-24 (z kanbanu alebo kalendára).
 */
function draftFromQuery(): VideoDraft {
  const { status, date } = route.query
  const isValidStatus = typeof status === 'string' && STATUS_ORDER.includes(status as VideoStatus)
  const isValidDate = typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)

  return createEmptyDraft({
    status: isValidStatus ? (status as VideoStatus) : 'idea',
    publishDate: isValidDate ? date : null,
  })
}

const initialDraft = draftFromQuery()

function handleSubmit(draft: VideoDraft): void {
  const video = videoStore.addVideo(draft)
  uiStore.notify('Video bolo pridané')
  router.push({ name: 'video-detail', params: { id: video.id } })
}

function handleCancel(): void {
  router.push({ name: 'board' })
}
</script>

<template>
  <div>
    <PageHeader
      title="Nové video"
      subtitle="Zapíš nápad alebo naplánuj ďalší upload."
      :back-to="{ name: 'board' }"
    />
    <VideoForm
      :initial-value="initialDraft"
      :tag-suggestions="videoStore.allTags"
      submit-label="Pridať video"
      @submit="handleSubmit"
      @cancel="handleCancel"
    />
  </div>
</template>
