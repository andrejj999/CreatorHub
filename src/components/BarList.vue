<script setup lang="ts">
import { computed } from 'vue'
import type { BarItem } from '@/composables/useStats'

/** Jednoduchý horizontálny stĺpcový graf z HTML a CSS (bez knižnice). */
const props = defineProps<{
  items: BarItem[]
}>()

const maxValue = computed(() => Math.max(1, ...props.items.map((item) => item.value)))

function widthOf(value: number): string {
  return `${(value / maxValue.value) * 100}%`
}
</script>

<template>
  <ul class="bar-list">
    <li v-for="item in items" :key="item.key" class="bar-list__item">
      <div class="bar-list__label">
        <v-icon v-if="item.icon" :icon="item.icon" :color="item.color" size="18" />
        <span>{{ item.label }}</span>
        <strong class="bar-list__value">{{ item.value }}</strong>
      </div>
      <div class="bar-list__track">
        <div
          class="bar-list__fill"
          :style="{ width: widthOf(item.value), background: `rgb(var(--v-theme-${item.color}))` }"
        />
      </div>
    </li>
  </ul>
</template>

<style scoped>
.bar-list {
  list-style: none;
  display: grid;
  gap: 16px;
}

.bar-list__label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 7px;
  font-size: 0.9rem;
  font-weight: 600;
}

.bar-list__value {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}

.bar-list__track {
  height: 8px;
  border-radius: 999px;
  background: rgba(var(--v-theme-on-surface), 0.07);
  overflow: hidden;
}

.bar-list__fill {
  height: 100%;
  min-width: 4px;
  border-radius: inherit;
  transition: width 0.4s ease;
}
</style>
