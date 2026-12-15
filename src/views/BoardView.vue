<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import KanbanColumn from '@/components/KanbanColumn.vue'
import PageHeader from '@/components/PageHeader.vue'
import SearchFilter from '@/components/SearchFilter.vue'
import VideoCard from '@/components/VideoCard.vue'
import { useVideoFilters } from '@/composables/useVideoFilters'
import { STATUS_CONFIG, STATUS_ORDER } from '@/constants/statuses'
import { useUiStore } from '@/stores/uiStore'
import { useVideoStore } from '@/stores/videoStore'
import type { Video, VideoStatus } from '@/types/video'
import { groupByStatus } from '@/utils/videos'

const router = useRouter()
const videoStore = useVideoStore()
const uiStore = useUiStore()

const { search, selectedTags, filteredVideos } = useVideoFilters(() => videoStore.videos)

/** Filtrované videá rozdelené do stĺpcov */
const columns = computed(() => groupByStatus(filteredVideos.value))

// ---------- Presúvanie ----------
function moveVideo(videoId: string, status: VideoStatus): void {
  const video = videoStore.getById(videoId)
  if (!video || video.status === status) return
  videoStore.moveVideo(videoId, status)
  uiStore.notify(`„${video.title}“ presunuté do fázy ${STATUS_CONFIG[status].label}`)
}

function addToColumn(status: VideoStatus): void {
  router.push({ name: 'video-create', query: { status } })
}

// ---------- Mazanie ----------
const videoToDelete = ref<Video | null>(null)
const isDeleteDialogOpen = ref(false)

function requestDelete(video: Video): void {
  videoToDelete.value = video
  isDeleteDialogOpen.value = true
}

function confirmDelete(): void {
  if (!videoToDelete.value) return
  videoStore.deleteVideo(videoToDelete.value.id)
  uiStore.notify('Video bolo zmazané', 'info')
  videoToDelete.value = null
}
</script>

<template>
  <div class="board">
    <PageHeader
      title="Plán obsahu"
      subtitle="Presúvaj videá medzi fázami ťahaním myšou alebo cez menu na karte."
    >
      <template #actions>
        <v-btn :to="{ name: 'video-create' }" color="primary" prepend-icon="mdi-plus">Nové video</v-btn>
      </template>
    </PageHeader>

    <SearchFilter
      v-model:search="search"
      v-model:tags="selectedTags"
      :available-tags="videoStore.allTags"
      class="mb-6"
    />

    <div class="board__columns">
      <KanbanColumn
        v-for="status in STATUS_ORDER"
        :key="status"
        :status="status"
        :count="columns[status].length"
        @drop-video="moveVideo($event, status)"
        @add="addToColumn(status)"
      >
        <VideoCard
          v-for="video in columns[status]"
          :key="video.id"
          :video="video"
          draggable
          @move="moveVideo(video.id, $event)"
          @delete="requestDelete(video)"
        />
      </KanbanColumn>
    </div>

    <ConfirmDialog
      v-model="isDeleteDialogOpen"
      title="Zmazať video?"
      :message="`Video „${videoToDelete?.title ?? ''}“ bude natrvalo odstránené. Túto akciu nie je možné vrátiť.`"
      confirm-text="Zmazať"
      icon="mdi-delete-outline"
      @confirm="confirmDelete"
    />
  </div>
</template>

<style scoped>
.board__columns {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  align-items: start;
}

@media (max-width: 1400px) {
  .board__columns {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 700px) {
  .board__columns {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
