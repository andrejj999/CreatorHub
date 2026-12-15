import { onScopeDispose, readonly, ref, watch, type Ref } from 'vue'

/**
 * Vráti kópiu hodnoty, ktorá sa aktualizuje až po `delay` ms od poslednej zmeny.
 * Pri vyhľadávaní sa tak filter neprepočítava pri každom stlačení klávesy.
 */
export function useDebouncedRef<T>(source: Ref<T>, delay = 250): Readonly<Ref<T>> {
  const debounced = ref(source.value) as Ref<T>
  let timeoutId: ReturnType<typeof setTimeout> | undefined

  watch(source, (value) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => {
      debounced.value = value
    }, delay)
  })

  onScopeDispose(() => clearTimeout(timeoutId))

  return readonly(debounced) as Readonly<Ref<T>>
}
