<script setup lang="ts">
import { computed, ref } from 'vue'
import { STATUS_CONFIG } from '@/constants/statuses'
import type { VideoStatus } from '@/types/video'
import EmptyState from './EmptyState.vue'

/**
 * Stĺpec kanban tabule. Karty dostane cez slot, pustenie karty (drop)
 * oznámi rodičovi udalosťou `drop-video` s id videa.
 */
const props = defineProps<{
  status: VideoStatus
  count: number
}>()

const emit = defineEmits<{
  dropVideo: [videoId: string]
  add: []
}>()

const config = computed(() => STATUS_CONFIG[props.status])
const accentColor = computed(() => `rgb(var(--v-theme-${config.value.color}))`)

// Počítadlo vstupov – dragenter/dragleave sa spúšťajú aj na vnorených prvkoch
const dragDepth = ref(0)
const isOver = computed(() => dragDepth.value > 0)

function onDragEnter(): void {
  dragDepth.value++
}

function onDragLeave(): void {
  dragDepth.value = Math.max(0, dragDepth.value - 1)
}

function onDrop(event: DragEvent): void {
  dragDepth.value = 0
  const videoId = event.dataTransfer?.getData('text/plain')
  if (videoId) emit('dropVideo', videoId)
}
</script>

<template>
  <section
    class="kanban-column"
    :class="{ 'kanban-column--over': isOver }"
    :style="{ '--column-accent': accentColor }"
    :aria-label="`Stĺpec ${config.label}`"
    @dragenter.prevent="onDragEnter"
    @dragover.prevent
    @dragleave="onDragLeave"
    @drop.prevent="onDrop"
  >
    <header class="kanban-column__header">
      <v-icon :icon="config.icon" :color="config.color" size="20" />
      <h2 class="kanban-column__title">{{ config.label }}</h2>
      <span class="kanban-column__count">{{ count }}</span>
      <v-spacer />
      <v-btn
        icon="mdi-plus"
        size="small"
        variant="text"
        density="comfortable"
        :aria-label="`Pridať video do fázy ${config.label}`"
        @click="emit('add')"
      />
    </header>

    <div class="kanban-column__body">
      <slot v-if="count > 0" />
      <EmptyState
        v-else
        dense
        :icon="config.icon"
        title="Zatiaľ prázdne"
        text="Presuň sem video alebo pridaj nové."
      />
    </div>
  </section>
</template>

<style scoped>
.kanban-column {
  display: flex;
  flex-direction: column;
  min-width: 0;
  border-radius: 20px;
  background: rgba(var(--v-theme-on-surface), 0.025);
  border: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
  border-top: 3px solid var(--column-accent);
  transition:
    background 0.15s ease,
    border-color 0.15s ease;
}

.kanban-column--over {
  background: color-mix(in srgb, var(--column-accent) 10%, transparent);
  border-color: var(--column-accent);
}

.kanban-column__header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 10px 10px 16px;
}

.kanban-column__title {
  font-size: 0.98rem;
  font-weight: 700;
}

.kanban-column__count {
  min-width: 24px;
  padding: 1px 8px;
  border-radius: 999px;
  text-align: center;
  font-size: 0.78rem;
  font-weight: 700;
  background: rgba(var(--v-theme-on-surface), 0.08);
}

.kanban-column__body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
  padding: 4px 12px 14px;
  min-height: 160px;
}
</style>
