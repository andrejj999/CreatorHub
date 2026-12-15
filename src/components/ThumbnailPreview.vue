<script setup lang="ts">
import { computed } from 'vue'
import { PLATFORM_CONFIG } from '@/constants/platforms'
import { THUMBNAIL_GRADIENTS } from '@/constants/thumbnails'
import type { Platform, ThumbnailColor } from '@/types/video'

/** Generovaný náhľad videa – farebný prechod s názvom a typom obsahu. */
const props = withDefaults(
  defineProps<{
    title: string
    color: ThumbnailColor
    platform: Platform
    size?: 'xs' | 'sm' | 'md' | 'lg'
  }>(),
  {
    size: 'md',
  },
)

const platformConfig = computed(() => PLATFORM_CONFIG[props.platform])
const displayTitle = computed(() => props.title.trim() || 'Názov videa')
</script>

<template>
  <div
    class="thumbnail"
    :class="`thumbnail--${size}`"
    :style="{ background: THUMBNAIL_GRADIENTS[color] }"
    role="img"
    :aria-label="`Náhľad videa ${displayTitle}`"
  >
    <span class="thumbnail__platform">
      <v-icon :icon="platformConfig.icon" size="14" />
      <span v-if="size === 'md' || size === 'lg'">{{ platformConfig.label }}</span>
    </span>
    <span class="thumbnail__play">
      <v-icon icon="mdi-play" />
    </span>
    <p v-if="size !== 'xs'" class="thumbnail__title">{{ displayTitle }}</p>
  </div>
</template>

<style scoped>
.thumbnail {
  position: relative;
  aspect-ratio: 16 / 9;
  width: 100%;
  overflow: hidden;
  border-radius: 12px;
  color: #fff;
  isolation: isolate;
}

/* Dekoratívne svetelné škvrny a jemný raster */
.thumbnail::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(circle at 85% 15%, rgba(255, 255, 255, 0.35), transparent 40%),
    radial-gradient(circle at 10% 110%, rgba(0, 0, 0, 0.45), transparent 55%),
    repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0 2px, transparent 2px 10px);
}

.thumbnail__platform {
  position: absolute;
  top: 8px;
  left: 8px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 7px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.38);
  backdrop-filter: blur(4px);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.thumbnail__play {
  position: absolute;
  top: 50%;
  right: 9%;
  display: grid;
  place-items: center;
  width: 18%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.22);
  border: 2px solid rgba(255, 255, 255, 0.55);
  transform: translateY(-62%);
}

.thumbnail__title {
  position: absolute;
  left: 10px;
  right: 28%;
  bottom: 9px;
  font-weight: 900;
  text-transform: uppercase;
  line-height: 1.08;
  letter-spacing: -0.01em;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.45);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.thumbnail--xs {
  border-radius: 10px;
}

.thumbnail--xs .thumbnail__platform {
  top: 5px;
  left: 5px;
  padding: 2px 5px;
}

.thumbnail--xs .thumbnail__play {
  right: 50%;
  width: 30%;
  transform: translate(50%, -50%);
}

.thumbnail--xs .thumbnail__play .v-icon {
  font-size: 14px;
}

.thumbnail--sm .thumbnail__title {
  font-size: 0.72rem;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}

.thumbnail--sm .thumbnail__play .v-icon {
  font-size: 14px;
}

.thumbnail--md .thumbnail__title {
  font-size: 1.05rem;
  left: 14px;
  bottom: 12px;
}

.thumbnail--lg {
  border-radius: 18px;
}

.thumbnail--lg .thumbnail__title {
  font-size: clamp(1.3rem, 2.6vw, 2rem);
  left: 22px;
  right: 26%;
  bottom: 20px;
}

.thumbnail--lg .thumbnail__platform {
  top: 14px;
  left: 14px;
  font-size: 0.8rem;
  padding: 5px 10px;
}

.thumbnail--lg .thumbnail__play .v-icon {
  font-size: 40px;
}
</style>
