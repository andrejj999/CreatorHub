<script setup lang="ts">
import { computed } from 'vue'
import { STATUS_CONFIG } from '@/constants/statuses'
import type { VideoStatus } from '@/types/video'

/** Farebný štítok s fázou videa. */
const props = withDefaults(
  defineProps<{
    status: VideoStatus
    size?: 'x-small' | 'small' | 'default'
  }>(),
  {
    size: 'small',
  },
)

const config = computed(() => STATUS_CONFIG[props.status])
</script>

<template>
  <v-chip :color="config.color" :size="size" :prepend-icon="config.icon" variant="tonal" class="status-badge">
    {{ config.label }}
  </v-chip>
</template>

<style scoped>
.status-badge {
  font-weight: 600;
}
</style>
