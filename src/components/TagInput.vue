<script setup lang="ts">
import { computed, ref } from 'vue'
import { normalizeTag } from '@/utils/videos'

/**
 * Vstup pre tagy s vlastným v-model (pole reťazcov).
 * Pole sa nikdy nemení priamo – vždy sa vytvorí nové (immutabilita).
 */
const tags = defineModel<string[]>({ required: true })

const props = withDefaults(
  defineProps<{
    suggestions?: string[]
    label?: string
    max?: number
  }>(),
  {
    suggestions: () => [],
    label: 'Tagy',
    max: 10,
  },
)

const input = ref('')

const isFull = computed(() => tags.value.length >= props.max)

const availableSuggestions = computed(() =>
  props.suggestions.filter((tag) => !tags.value.includes(tag)).slice(0, 8),
)

function addTag(raw: string): void {
  const tag = normalizeTag(raw)
  if (!tag || tags.value.includes(tag) || isFull.value) return
  tags.value = [...tags.value, tag]
}

function removeTag(tag: string): void {
  tags.value = tags.value.filter((item) => item !== tag)
}

function commitInput(): void {
  input.value.split(',').forEach(addTag)
  input.value = ''
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Enter' || event.key === ',') {
    event.preventDefault()
    commitInput()
  } else if (event.key === 'Backspace' && input.value === '' && tags.value.length > 0) {
    removeTag(tags.value[tags.value.length - 1] as string)
  }
}
</script>

<template>
  <div class="tag-input">
    <v-text-field
      v-model="input"
      :label="label"
      :disabled="isFull"
      :hint="`Enter alebo čiarka pridá tag (${tags.length}/${max})`"
      persistent-hint
      prepend-inner-icon="mdi-tag-outline"
      @keydown="onKeydown"
      @blur="commitInput"
    />

    <div v-if="tags.length" class="tag-input__chips">
      <v-chip
        v-for="tag in tags"
        :key="tag"
        color="primary"
        variant="tonal"
        size="small"
        closable
        :close-label="`Odstrániť tag ${tag}`"
        @click:close="removeTag(tag)"
      >
        #{{ tag }}
      </v-chip>
    </div>

    <div v-if="availableSuggestions.length && !isFull" class="tag-input__suggestions">
      <span class="tag-input__suggestions-label">Návrhy:</span>
      <v-chip
        v-for="tag in availableSuggestions"
        :key="tag"
        size="small"
        variant="outlined"
        prepend-icon="mdi-plus"
        @click="addTag(tag)"
      >
        {{ tag }}
      </v-chip>
    </div>
  </div>
</template>

<style scoped>
.tag-input__chips,
.tag-input__suggestions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 10px;
}

.tag-input__suggestions-label {
  font-size: 0.8rem;
  color: rgba(var(--v-theme-on-surface), 0.55);
  margin-right: 2px;
}
</style>
