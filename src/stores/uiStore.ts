import { defineStore } from 'pinia'
import { ref } from 'vue'

export type NotificationColor = 'success' | 'info' | 'warning' | 'error'

interface SnackbarState {
  visible: boolean
  text: string
  color: NotificationColor
}

/** Stav používateľského rozhrania – globálne notifikácie (snackbar). */
export const useUiStore = defineStore('ui', () => {
  const snackbar = ref<SnackbarState>({ visible: false, text: '', color: 'success' })

  function notify(text: string, color: NotificationColor = 'success'): void {
    snackbar.value = { visible: true, text, color }
  }

  function closeSnackbar(): void {
    snackbar.value.visible = false
  }

  return { snackbar, notify, closeSnackbar }
})
