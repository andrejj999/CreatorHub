<script setup lang="ts">
/** Karta s jedným číselným údajom (počet videí, splnenie cieľa…). */
withDefaults(
  defineProps<{
    title: string
    value: string | number
    icon: string
    color?: string
    hint?: string
  }>(),
  {
    color: 'primary',
    hint: '',
  },
)
</script>

<template>
  <v-card class="stat-card pa-5 h-100">
    <div class="d-flex align-center justify-space-between ga-3">
      <span class="stat-card__title">{{ title }}</span>
      <v-avatar :color="color" variant="tonal" rounded="lg" size="38">
        <v-icon :icon="icon" size="20" />
      </v-avatar>
    </div>
    <p class="stat-card__value">{{ value }}</p>
    <p v-if="hint" class="stat-card__hint">{{ hint }}</p>
  </v-card>
</template>

<style scoped>
.stat-card__title {
  font-size: 0.88rem;
  font-weight: 600;
  color: rgba(var(--v-theme-on-surface), 0.65);
}

.stat-card__value {
  margin-top: 14px;
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1;
}

.stat-card__hint {
  margin-top: 8px;
  font-size: 0.8rem;
  color: rgba(var(--v-theme-on-surface), 0.55);
}
</style>
