import { computed, ref, toValue, type MaybeRefOrGetter } from 'vue'
import type { Video } from '@/types/video'
import { useDebouncedRef } from './useDebouncedRef'

/**
 * Filtrovanie videí podľa textu (názov, popis) a tagov.
 * Logika je oddelená od komponentov, takže sa dá použiť na viacerých stránkach.
 */
export function useVideoFilters(source: MaybeRefOrGetter<readonly Video[]>) {
  const search = ref('')
  const selectedTags = ref<string[]>([])
  const debouncedSearch = useDebouncedRef(search)

  const hasActiveFilters = computed(() => search.value.trim() !== '' || selectedTags.value.length > 0)

  const filteredVideos = computed(() => {
    const query = debouncedSearch.value.trim().toLowerCase()
    const tags = selectedTags.value
    const videos = toValue(source)

    if (!query && tags.length === 0) return videos

    return videos.filter((video) => {
      const matchesQuery =
        !query ||
        video.title.toLowerCase().includes(query) ||
        video.description.toLowerCase().includes(query)
      const matchesTags = tags.every((tag) => video.tags.includes(tag))
      return matchesQuery && matchesTags
    })
  })

  function resetFilters(): void {
    search.value = ''
    selectedTags.value = []
  }

  return { search, selectedTags, filteredVideos, hasActiveFilters, resetFilters }
}
