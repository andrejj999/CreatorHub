<script setup lang="ts">
import { computed } from 'vue'

/**
 * Vyhľadávanie a filter podľa tagov.
 * Používa dva v-modely: v-model:search a v-model:tags.
 */
const search = defineModel<string>('search', { required: true })
const tags = defineModel<string[]>('tags', { required: true })

defineProps<{
  availableTags: string[]
}>()

const hasFilters = computed(() => search.value !== '' || tags.value.length > 0)

function updateSearch(value: string | null): void {
  // Vuetify pri vymazaní (clearable) vracia null – udržíme typ string
  search.value = value ?? ''
}

function resetFilters(): void {
  search.value = ''
  tags.value = []
}
</script>

<template>
  <div class="search-filter">
    <v-text-field
      :model-value="search"
      class="search-filter__search"
      placeholder="Hľadať podľa názvu alebo popisu…"
      prepend-inner-icon="mdi-magnify"
      clearable
      hide-details
      aria-label="Hľadať videá"
      @update:model-value="updateSearch"
    />
    <v-autocomplete
      v-model="tags"
      class="search-filter__tags"
      :items="availableTags"
      placeholder="Filtrovať podľa tagov"
      prepend-inner-icon="mdi-tag-outline"
      multiple
      chips
      closable-chips
      hide-details
      aria-label="Filtrovať podľa tagov"
    />
    <v-btn
      v-if="hasFilters"
      variant="text"
      prepend-icon="mdi-filter-remove-outline"
      class="search-filter__reset"
      @click="resetFilters"
    >
      Zrušiť filter
    </v-btn>
  </div>
</template>

<style scoped>
.search-filter {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.search-filter__search {
  flex: 1 1 280px;
}

.search-filter__tags {
  flex: 1 1 260px;
}

.search-filter__reset {
  flex: 0 0 auto;
}
</style>
