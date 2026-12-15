<script setup lang="ts">
import { reactive, useTemplateRef } from 'vue'
import type { VForm } from 'vuetify/components'
import { PLATFORM_CONFIG, PLATFORM_ORDER } from '@/constants/platforms'
import { STATUS_ITEMS } from '@/constants/statuses'
import { THUMBNAIL_COLORS, THUMBNAIL_GRADIENTS } from '@/constants/thumbnails'
import type { VideoDraft } from '@/types/video'
import { createEmptyDraft } from '@/utils/videos'
import StatusBadge from './StatusBadge.vue'
import TagInput from './TagInput.vue'
import ThumbnailPreview from './ThumbnailPreview.vue'

/**
 * Formulár na vytvorenie aj úpravu videa (použitý na dvoch stránkach).
 * Prijme počiatočné hodnoty cez props a hotové údaje odošle udalosťou `submit`.
 */
const props = withDefaults(
  defineProps<{
    initialValue?: VideoDraft
    submitLabel?: string
    tagSuggestions?: string[]
  }>(),
  {
    initialValue: undefined,
    submitLabel: 'Uložiť video',
    tagSuggestions: () => [],
  },
)

const emit = defineEmits<{
  submit: [draft: VideoDraft]
  cancel: []
}>()

// Lokálna kópia – formulár nikdy nemení prop priamo (jednosmerný tok dát)
const form = reactive<VideoDraft>(
  props.initialValue ? { ...props.initialValue, tags: [...props.initialValue.tags] } : createEmptyDraft(),
)

const formElement = useTemplateRef<VForm>('videoForm')

const titleRules = [
  (value: string) => value.trim().length > 0 || 'Názov je povinný',
  (value: string) => value.length <= 100 || 'Názov môže mať najviac 100 znakov',
]

const dateRules = [
  (value: string) => form.status !== 'published' || value !== '' || 'Zverejnené video musí mať dátum',
]

function updatePublishDate(value: string | null): void {
  form.publishDate = value || null
}

async function handleSubmit(): Promise<void> {
  const result = await formElement.value?.validate()
  if (!result?.valid) return

  emit('submit', {
    ...form,
    title: form.title.trim(),
    description: form.description.trim(),
    tags: [...form.tags],
  })
}
</script>

<template>
  <v-form ref="videoForm" class="video-form" @submit.prevent="handleSubmit">
    <v-row>
      <v-col cols="12" md="7">
        <v-card class="pa-5 pa-sm-6">
          <h2 class="ch-section-title mb-5">Základné informácie</h2>

          <v-text-field
            v-model="form.title"
            label="Názov videa"
            :rules="titleRules"
            counter="100"
            autofocus
            class="mb-2"
          />

          <v-textarea
            v-model="form.description"
            label="Popis a poznámky"
            rows="4"
            auto-grow
            class="mb-2"
          />

          <v-row>
            <v-col cols="12" sm="6">
              <v-select v-model="form.status" :items="STATUS_ITEMS" label="Fáza tvorby" />
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                :model-value="form.publishDate ?? ''"
                type="date"
                label="Dátum zverejnenia"
                :rules="dateRules"
                clearable
                @update:model-value="updatePublishDate"
              />
            </v-col>
          </v-row>

          <p class="video-form__label">Typ obsahu</p>
          <v-btn-toggle
            v-model="form.platform"
            mandatory
            divided
            border
            variant="text"
            color="primary"
            rounded="lg"
            class="mb-6 video-form__platforms"
          >
            <v-btn
              v-for="platform in PLATFORM_ORDER"
              :key="platform"
              :value="platform"
              :prepend-icon="PLATFORM_CONFIG[platform].icon"
            >
              {{ PLATFORM_CONFIG[platform].label }}
            </v-btn>
          </v-btn-toggle>

          <TagInput v-model="form.tags" :suggestions="tagSuggestions" />
        </v-card>
      </v-col>

      <v-col cols="12" md="5">
        <v-card class="pa-5 pa-sm-6 video-form__preview">
          <h2 class="ch-section-title mb-4">Náhľad</h2>
          <ThumbnailPreview :title="form.title" :color="form.thumbnailColor" :platform="form.platform" />

          <div class="d-flex align-center ga-2 mt-4">
            <StatusBadge :status="form.status" />
          </div>

          <p class="video-form__label mt-6">Farba náhľadu</p>
          <div class="video-form__swatches" role="radiogroup" aria-label="Farba náhľadu">
            <button
              v-for="color in THUMBNAIL_COLORS"
              :key="color"
              type="button"
              role="radio"
              class="video-form__swatch"
              :class="{ 'video-form__swatch--active': form.thumbnailColor === color }"
              :style="{ background: THUMBNAIL_GRADIENTS[color] }"
              :aria-checked="form.thumbnailColor === color"
              :aria-label="color"
              @click="form.thumbnailColor = color"
            />
          </div>

          <v-divider class="my-6" />

          <div class="d-flex flex-wrap ga-3 justify-end">
            <v-btn variant="text" size="large" @click="emit('cancel')">Zrušiť</v-btn>
            <v-btn type="submit" color="primary" size="large" prepend-icon="mdi-content-save-outline">
              {{ submitLabel }}
            </v-btn>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-form>
</template>

<style scoped>
.video-form__label {
  margin-bottom: 10px;
  font-size: 0.85rem;
  font-weight: 600;
  color: rgba(var(--v-theme-on-surface), 0.7);
}

.video-form__platforms {
  flex-wrap: wrap;
  height: auto !important;
}

.video-form__preview {
  position: sticky;
  top: 88px;
}

.video-form__swatches {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.video-form__swatch {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 2px solid transparent;
  outline: 2px solid transparent;
  outline-offset: 2px;
  cursor: pointer;
  transition:
    transform 0.12s ease,
    outline-color 0.12s ease;
}

.video-form__swatch:hover {
  transform: scale(1.06);
}

.video-form__swatch:focus-visible,
.video-form__swatch--active {
  outline-color: rgb(var(--v-theme-on-surface));
}
</style>
