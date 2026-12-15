<script setup lang="ts">
import { computed, ref } from 'vue'
import { PLATFORM_CONFIG } from '@/constants/platforms'
import { STATUS_CONFIG, STATUS_ORDER } from '@/constants/statuses'
import type { Video, VideoStatus } from '@/types/video'
import { formatRelative, formatShortDate } from '@/utils/date'
import StatusBadge from './StatusBadge.vue'
import ThumbnailPreview from './ThumbnailPreview.vue'

/**
 * Karta videa. Komponent dáta nemení – iba oznamuje rodičovi,
 * čo chce používateľ urobiť (emit `move` a `delete`).
 */
const props = withDefaults(
  defineProps<{
    video: Video
    /** Kompaktné zobrazenie v riadku (dashboard, kalendár) */
    compact?: boolean
    /** Povolí presúvanie karty myšou (HTML5 Drag and Drop) */
    draggable?: boolean
  }>(),
  {
    compact: false,
    draggable: false,
  },
)

const emit = defineEmits<{
  move: [status: VideoStatus]
  delete: []
}>()

const MAX_VISIBLE_TAGS = 3

const isDragging = ref(false)

const detailRoute = computed(() => ({ name: 'video-detail', params: { id: props.video.id } }))
const editRoute = computed(() => ({ name: 'video-edit', params: { id: props.video.id } }))

const otherStatuses = computed(() => STATUS_ORDER.filter((status) => status !== props.video.status))
const visibleTags = computed(() => props.video.tags.slice(0, MAX_VISIBLE_TAGS))
const hiddenTagCount = computed(() => Math.max(0, props.video.tags.length - MAX_VISIBLE_TAGS))

const dateLabel = computed(() =>
  props.video.publishDate
    ? `${formatShortDate(props.video.publishDate)} · ${formatRelative(props.video.publishDate)}`
    : 'Bez dátumu',
)

function onDragStart(event: DragEvent): void {
  if (!props.draggable || !event.dataTransfer) return
  event.dataTransfer.setData('text/plain', props.video.id)
  event.dataTransfer.effectAllowed = 'move'
  isDragging.value = true
}

function onDragEnd(): void {
  isDragging.value = false
}
</script>

<template>
  <!-- Kompaktné zobrazenie -->
  <v-card v-if="compact" class="video-card video-card--compact pa-2" :to="detailRoute">
    <div class="video-card__compact-thumb">
      <ThumbnailPreview :title="video.title" :color="video.thumbnailColor" :platform="video.platform" size="xs" />
    </div>
    <div class="video-card__compact-body">
      <p class="video-card__title">{{ video.title }}</p>
      <div class="video-card__meta">
        <StatusBadge :status="video.status" size="x-small" />
        <span class="video-card__date">
          <v-icon icon="mdi-calendar-blank-outline" size="14" />
          {{ dateLabel }}
        </span>
      </div>
    </div>
    <v-icon icon="mdi-chevron-right" class="video-card__chevron" />
  </v-card>

  <!-- Plné zobrazenie (kanban tabuľa) -->
  <v-card
    v-else
    class="video-card"
    :class="{ 'video-card--dragging': isDragging, 'video-card--draggable': draggable }"
    :draggable="draggable"
    @dragstart="onDragStart"
    @dragend="onDragEnd"
  >
    <router-link :to="detailRoute" class="video-card__thumb-link" :aria-label="`Otvoriť ${video.title}`">
      <ThumbnailPreview :title="video.title" :color="video.thumbnailColor" :platform="video.platform" size="sm" />
    </router-link>

    <div class="video-card__body">
      <router-link :to="detailRoute" class="video-card__title video-card__title--link">
        {{ video.title }}
      </router-link>

      <div v-if="video.tags.length" class="video-card__tags">
        <v-chip v-for="tag in visibleTags" :key="tag" size="x-small" variant="tonal">#{{ tag }}</v-chip>
        <v-chip v-if="hiddenTagCount > 0" size="x-small" variant="text">+{{ hiddenTagCount }}</v-chip>
      </div>

      <div class="video-card__footer">
        <span class="video-card__date">
          <v-icon :icon="PLATFORM_CONFIG[video.platform].icon" size="14" />
          {{ dateLabel }}
        </span>

        <v-menu location="bottom end">
          <template #activator="{ props: menuProps }">
            <v-btn
              v-bind="menuProps"
              icon="mdi-dots-horizontal"
              variant="text"
              size="small"
              density="comfortable"
              :aria-label="`Akcie pre ${video.title}`"
            />
          </template>

          <v-list density="compact" min-width="210" rounded="lg">
            <v-list-subheader>Presunúť do</v-list-subheader>
            <v-list-item
              v-for="status in otherStatuses"
              :key="status"
              :title="STATUS_CONFIG[status].label"
              @click="emit('move', status)"
            >
              <template #prepend>
                <v-icon :icon="STATUS_CONFIG[status].icon" :color="STATUS_CONFIG[status].color" />
              </template>
            </v-list-item>
            <v-divider class="my-1" />
            <v-list-item :to="editRoute" prepend-icon="mdi-pencil-outline" title="Upraviť" />
            <v-list-item
              prepend-icon="mdi-delete-outline"
              title="Zmazať"
              base-color="error"
              @click="emit('delete')"
            />
          </v-list>
        </v-menu>
      </div>
    </div>
  </v-card>
</template>

<style scoped>
.video-card {
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease,
    border-color 0.15s ease,
    opacity 0.15s ease;
}

.video-card:hover {
  transform: translateY(-2px);
  border-color: rgba(var(--v-theme-primary), 0.45) !important;
  box-shadow: 0 10px 28px -14px rgba(0, 0, 0, 0.55);
}

.video-card--draggable {
  cursor: grab;
}

.video-card--dragging {
  opacity: 0.45;
  transform: rotate(1.5deg);
}

.video-card__thumb-link {
  display: block;
  padding: 8px 8px 0;
}

.video-card__body {
  padding: 10px 12px 8px;
}

.video-card__title {
  font-weight: 700;
  font-size: 0.93rem;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.video-card__title--link {
  color: inherit;
  text-decoration: none;
}

.video-card__title--link:hover {
  color: rgb(var(--v-theme-primary));
}

.video-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 8px;
}

.video-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 6px;
}

.video-card__date {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.76rem;
  color: rgba(var(--v-theme-on-surface), 0.6);
}

/* Kompaktný variant */
.video-card--compact {
  display: flex;
  align-items: center;
  gap: 14px;
}

.video-card__compact-thumb {
  flex: 0 0 104px;
}

.video-card__compact-body {
  flex: 1;
  min-width: 0;
}

.video-card__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
}

.video-card__chevron {
  opacity: 0.4;
  margin-right: 4px;
}

@media (max-width: 480px) {
  .video-card__compact-thumb {
    flex-basis: 84px;
  }
}
</style>
