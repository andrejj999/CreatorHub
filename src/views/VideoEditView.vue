<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import EmptyState from '@/components/EmptyState.vue'
import PageHeader from '@/components/PageHeader.vue'
import VideoForm from '@/components/VideoForm.vue'
import { useUiStore } from '@/stores/uiStore'
import { useVideoStore } from '@/stores/videoStore'
import type { VideoDraft } from '@/types/video'
import { toDraft } from '@/utils/videos'

/** id príde z URL cez `props: true` v routeri */
const props = defineProps<{
  id: string
}>()

const router = useRouter()
const videoStore = useVideoStore()
const uiStore = useUiStore()

const video = computed(() => videoStore.getById(props.id))
const initialDraft = computed(() => (video.value ? toDraft(video.value) : undefined))

function handleSubmit(draft: VideoDraft): void {
  videoStore.updateVideo(props.id, draft)
  uiStore.notify('Zmeny boli uložené')
  router.push({ name: 'video-detail', params: { id: props.id } })
}

function handleCancel(): void {
  router.push({ name: 'video-detail', params: { id: props.id } })
}
</script>

<template>
  <div>
    <template v-if="video && initialDraft">
      <PageHeader
        title="Úprava videa"
        :subtitle="video.title"
        :back-to="{ name: 'video-detail', params: { id: video.id } }"
      />
      <VideoForm
        :initial-value="initialDraft"
        :tag-suggestions="videoStore.allTags"
        submit-label="Uložiť zmeny"
        @submit="handleSubmit"
        @cancel="handleCancel"
      />
    </template>

    <v-card v-else>
      <EmptyState
        icon="mdi-movie-off-outline"
        title="Video sa nenašlo"
        text="Možno bolo zmazané alebo je odkaz nesprávny."
      >
        <v-btn :to="{ name: 'board' }" color="primary">Späť na plán obsahu</v-btn>
      </EmptyState>
    </v-card>
  </div>
</template>
