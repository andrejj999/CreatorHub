<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

/** Hlavička podstránky – titulok, podtitulok, voliteľné tlačidlo Späť a slot pre akcie. */
defineProps<{
  title: string
  subtitle?: string
  backTo?: RouteLocationRaw
}>()
</script>

<template>
  <header class="page-header">
    <div class="page-header__text">
      <v-btn
        v-if="backTo"
        :to="backTo"
        variant="text"
        size="small"
        prepend-icon="mdi-arrow-left"
        class="page-header__back"
      >
        Späť
      </v-btn>
      <h1 class="page-header__title">{{ title }}</h1>
      <p v-if="subtitle" class="page-header__subtitle">{{ subtitle }}</p>
    </div>

    <div v-if="$slots.actions" class="page-header__actions">
      <slot name="actions" />
    </div>
  </header>
</template>

<style scoped>
.page-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 28px;
}

.page-header__text {
  min-width: 0;
}

.page-header__back {
  margin-left: -10px;
  margin-bottom: 6px;
  opacity: 0.8;
}

.page-header__title {
  font-size: clamp(1.6rem, 2.4vw, 2.1rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.15;
  overflow-wrap: anywhere;
}

.page-header__subtitle {
  margin-top: 6px;
  color: rgba(var(--v-theme-on-background), 0.62);
  font-size: 0.98rem;
}

.page-header__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
