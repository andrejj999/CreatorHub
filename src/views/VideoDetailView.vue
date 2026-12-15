<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import EmptyState from '@/components/EmptyState.vue'
import PageHeader from '@/components/PageHeader.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import ThumbnailPreview from '@/components/ThumbnailPreview.vue'
import { PLATFORM_CONFIG } from '@/constants/platforms'
import { getNextStatus, getPreviousStatus, STATUS_CONFIG, STATUS_ORDER } from '@/constants/statuses'
import { useUiStore } from '@/stores/uiStore'
import { useVideoStore } from '@/stores/videoStore'
import type { VideoStatus } from '@/types/video'
import { formatDate, formatRelative } from '@/utils/date'

const props = defineProps<{
  id: string
}>()

const router = useRouter()
const videoStore = useVideoStore()
const uiStore = useUiStore()

const video = computed(() => videoStore.getById(props.id))

const currentStep = computed(() => (video.value ? STATUS_ORDER.indexOf(video.value.status) : 0))
const nextStatus = computed(() => (video.value ? getNextStatus(video.value.status) : null))
const previousStatus = computed(() => (video.value ? getPreviousStatus(video.value.status) : null))

const formatTimestamp = (iso: string): string => formatDate(iso.slice(0, 10))

function changeStatus(status: VideoStatus): void {
  videoStore.moveVideo(props.id, status)
  uiStore.notify(`Fáza zmenená na ${STATUS_CONFIG[status].label}`)
}

const isDeleteDialogOpen = ref(false)

async function confirmDelete(): Promise<void> {
  // Najprv odídeme zo stránky, až potom zmažeme – detail sa tak neprekreslí na „nenájdené“
  await router.push({ name: 'board' })
  videoStore.deleteVideo(props.id)
  uiStore.notify('Video bolo zmazané', 'info')
}
</script>

<template>
  <div>
    <template v-if="video">
      <PageHeader :title="video.title" :back-to="{ name: 'board' }">
        <template #actions>
          <v-btn
            :to="{ name: 'video-edit', params: { id: video.id } }"
            variant="tonal"
            prepend-icon="mdi-pencil-outline"
          >
            Upraviť
          </v-btn>
          <v-btn
            color="error"
            variant="text"
            prepend-icon="mdi-delete-outline"
            @click="isDeleteDialogOpen = true"
          >
            Zmazať
          </v-btn>
        </template>
      </PageHeader>

      <v-row>
        <v-col cols="12" lg="8">
          <ThumbnailPreview
            :title="video.title"
            :color="video.thumbnailColor"
            :platform="video.platform"
            size="lg"
          />

          <!-- Postup fázami tvorby -->
          <v-card class="pa-5 mt-6">
            <h2 class="ch-section-title mb-5">Fáza tvorby</h2>
            <ol class="steps">
              <li
                v-for="(status, index) in STATUS_ORDER"
                :key="status"
                class="steps__item"
                :class="{
                  'steps__item--done': index < currentStep,
                  'steps__item--current': index === currentStep,
                }"
                :style="{ '--step-color': `rgb(var(--v-theme-${STATUS_CONFIG[status].color}))` }"
              >
                <span class="steps__icon">
                  <v-icon :icon="index < currentStep ? 'mdi-check' : STATUS_CONFIG[status].icon" size="18" />
                </span>
                <span class="steps__label">{{ STATUS_CONFIG[status].label }}</span>
              </li>
            </ol>

            <div class="d-flex flex-wrap ga-3 mt-6">
              <v-btn
                v-if="previousStatus"
                variant="text"
                prepend-icon="mdi-arrow-left"
                @click="changeStatus(previousStatus)"
              >
                Späť do: {{ STATUS_CONFIG[previousStatus].label }}
              </v-btn>
              <v-spacer />
              <v-btn
                v-if="nextStatus"
                :color="STATUS_CONFIG[nextStatus].color"
                variant="flat"
                append-icon="mdi-arrow-right"
                @click="changeStatus(nextStatus)"
              >
                Posunúť do: {{ STATUS_CONFIG[nextStatus].label }}
              </v-btn>
              <p v-else class="detail__done">
                <v-icon icon="mdi-party-popper" class="mr-1" /> Video je zverejnené
              </p>
            </div>
          </v-card>

          <v-card class="pa-5 mt-6">
            <h2 class="ch-section-title mb-3">Popis a poznámky</h2>
            <p v-if="video.description" class="detail__description">{{ video.description }}</p>
            <p v-else class="detail__muted">Bez popisu.</p>
          </v-card>
        </v-col>

        <v-col cols="12" lg="4">
          <v-card class="pa-5">
            <h2 class="ch-section-title mb-4">Detaily</h2>
            <dl class="detail__list">
              <div>
                <dt>Fáza</dt>
                <dd><StatusBadge :status="video.status" /></dd>
              </div>
              <div>
                <dt>Typ obsahu</dt>
                <dd>
                  <v-icon :icon="PLATFORM_CONFIG[video.platform].icon" size="18" class="mr-1" />
                  {{ PLATFORM_CONFIG[video.platform].label }}
                </dd>
              </div>
              <div>
                <dt>Zverejnenie</dt>
                <dd v-if="video.publishDate">
                  {{ formatDate(video.publishDate) }}
                  <span class="detail__muted">({{ formatRelative(video.publishDate) }})</span>
                </dd>
                <dd v-else class="detail__muted">Nenaplánované</dd>
              </div>
              <div>
                <dt>Vytvorené</dt>
                <dd>{{ formatTimestamp(video.createdAt) }}</dd>
              </div>
              <div>
                <dt>Naposledy upravené</dt>
                <dd>{{ formatTimestamp(video.updatedAt) }}</dd>
              </div>
            </dl>

            <v-divider class="my-5" />

            <h3 class="detail__subtitle">Tagy</h3>
            <div v-if="video.tags.length" class="d-flex flex-wrap ga-2">
              <v-chip v-for="tag in video.tags" :key="tag" size="small" variant="tonal" color="primary">
                #{{ tag }}
              </v-chip>
            </div>
            <p v-else class="detail__muted">Žiadne tagy.</p>
          </v-card>
        </v-col>
      </v-row>

      <ConfirmDialog
        v-model="isDeleteDialogOpen"
        title="Zmazať video?"
        :message="`Video „${video.title}“ bude natrvalo odstránené.`"
        confirm-text="Zmazať"
        icon="mdi-delete-outline"
        @confirm="confirmDelete"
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

<style scoped>
.steps {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}

.steps__item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
  color: rgba(var(--v-theme-on-surface), 0.45);
}

/* Spojovacia čiara medzi krokmi */
.steps__item:not(:first-child)::before {
  content: '';
  position: absolute;
  top: 19px;
  right: calc(50% + 24px);
  width: calc(100% - 40px);
  height: 2px;
  border-radius: 2px;
  background: rgba(var(--v-theme-on-surface), 0.12);
}

.steps__item--done:not(:first-child)::before,
.steps__item--current:not(:first-child)::before {
  background: var(--step-color);
}

.steps__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid rgba(var(--v-theme-on-surface), 0.15);
}

.steps__item--done,
.steps__item--current {
  color: rgb(var(--v-theme-on-surface));
}

.steps__item--done .steps__icon {
  border-color: var(--step-color);
  color: var(--step-color);
}

.steps__item--current .steps__icon {
  border-color: var(--step-color);
  background: var(--step-color);
  color: #fff;
  box-shadow: 0 0 0 6px color-mix(in srgb, var(--step-color) 20%, transparent);
}

.steps__label {
  font-size: 0.85rem;
  font-weight: 600;
}

.detail__description {
  white-space: pre-line;
  line-height: 1.65;
}

.detail__muted {
  color: rgba(var(--v-theme-on-surface), 0.55);
}

.detail__done {
  display: flex;
  align-items: center;
  font-weight: 600;
  color: rgb(var(--v-theme-status-published));
}

.detail__list {
  display: grid;
  gap: 16px;
}

.detail__list dt {
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: rgba(var(--v-theme-on-surface), 0.5);
  margin-bottom: 4px;
}

.detail__list dd {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}

.detail__subtitle {
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: rgba(var(--v-theme-on-surface), 0.5);
  margin-bottom: 10px;
}
</style>
