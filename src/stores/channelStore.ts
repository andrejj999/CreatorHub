import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { channelRepository } from '@/repositories'
import type { ChannelSettings, ThemeMode } from '@/types/channel'

const DEFAULT_SETTINGS: ChannelSettings = {
  name: 'PixelPlay',
  handle: '@pixelplay',
  monthlyGoal: 8,
  theme: 'dark',
}

/** Nastavenia kanála a vzhľadu aplikácie. */
export const useChannelStore = defineStore('channel', () => {
  // ---------- STATE ----------
  const settings = ref<ChannelSettings>({ ...DEFAULT_SETTINGS, ...channelRepository.load() })

  // ---------- GETTERS ----------
  /** Názov Vuetify témy podľa zvoleného režimu */
  const themeName = computed(() => (settings.value.theme === 'dark' ? 'creatorDark' : 'creatorLight'))

  /** Iniciály kanála pre avatar, napr. "HI" */
  const initials = computed(() => settings.value.name.trim().slice(0, 2).toUpperCase() || 'CH')

  // ---------- ACTIONS ----------
  function persist(): void {
    channelRepository.save(settings.value)
  }

  function updateSettings(patch: Partial<ChannelSettings>): void {
    settings.value = { ...settings.value, ...patch }
    persist()
  }

  function setTheme(theme: ThemeMode): void {
    updateSettings({ theme })
  }

  function toggleTheme(): void {
    setTheme(settings.value.theme === 'dark' ? 'light' : 'dark')
  }

  return { settings, themeName, initials, updateSettings, setTheme, toggleTheme }
})
