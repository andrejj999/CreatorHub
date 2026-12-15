<script setup lang="ts">
/** Prázdny stav – zobrazí sa, keď nie sú žiadne dáta. Slot slúži na tlačidlo akcie. */
withDefaults(
  defineProps<{
    title: string
    text?: string
    icon?: string
    dense?: boolean
  }>(),
  {
    text: '',
    icon: 'mdi-inbox-outline',
    dense: false,
  },
)
</script>

<template>
  <div class="empty-state" :class="{ 'empty-state--dense': dense }">
    <div class="empty-state__icon">
      <v-icon :icon="icon" :size="dense ? 22 : 34" />
    </div>
    <p class="empty-state__title">{{ title }}</p>
    <p v-if="text" class="empty-state__text">{{ text }}</p>
    <div v-if="$slots.default" class="empty-state__action">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 48px 24px;
}

.empty-state--dense {
  padding: 24px 12px;
}

.empty-state__icon {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  margin-bottom: 14px;
  border-radius: 22px;
  background: rgba(var(--v-theme-primary), 0.1);
  color: rgb(var(--v-theme-primary));
}

.empty-state--dense .empty-state__icon {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  margin-bottom: 10px;
  background: rgba(var(--v-theme-on-surface), 0.06);
  color: rgba(var(--v-theme-on-surface), 0.55);
}

.empty-state__title {
  font-weight: 700;
  font-size: 1.05rem;
}

.empty-state--dense .empty-state__title {
  font-size: 0.9rem;
}

.empty-state__text {
  max-width: 340px;
  margin-top: 4px;
  font-size: 0.9rem;
  color: rgba(var(--v-theme-on-surface), 0.6);
}

.empty-state--dense .empty-state__text {
  font-size: 0.8rem;
}

.empty-state__action {
  margin-top: 18px;
}
</style>
