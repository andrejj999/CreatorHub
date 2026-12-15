<script setup lang="ts">
import { computed, reactive, ref, useTemplateRef } from 'vue'
import type { VForm } from 'vuetify/components'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import PageHeader from '@/components/PageHeader.vue'
import { useChannelStore } from '@/stores/channelStore'
import { useUiStore } from '@/stores/uiStore'
import { useVideoStore } from '@/stores/videoStore'
import type { ThemeMode } from '@/types/channel'

const channelStore = useChannelStore()
const videoStore = useVideoStore()
const uiStore = useUiStore()

// ---------- Nastavenia kanála (lokálna kópia, uloží sa až tlačidlom) ----------
const channelForm = reactive({
  name: channelStore.settings.name,
  handle: channelStore.settings.handle,
  monthlyGoal: channelStore.settings.monthlyGoal,
})

const formElement = useTemplateRef<VForm>('channelFormRef')

const nameRules = [(value: string) => value.trim().length > 0 || 'Názov kanála je povinný']
const handleRules = [(value: string) => /^@[\w.-]{2,30}$/.test(value) || 'Formát @nazov (2 – 30 znakov)']

const hasChanges = computed(
  () =>
    channelForm.name !== channelStore.settings.name ||
    channelForm.handle !== channelStore.settings.handle ||
    channelForm.monthlyGoal !== channelStore.settings.monthlyGoal,
)

async function saveChannel(): Promise<void> {
  const result = await formElement.value?.validate()
  if (!result?.valid) return
  channelStore.updateSettings({
    name: channelForm.name.trim(),
    handle: channelForm.handle.trim(),
    monthlyGoal: channelForm.monthlyGoal,
  })
  uiStore.notify('Nastavenia kanála boli uložené')
}

// ---------- Vzhľad ----------
const themeMode = computed({
  get: () => channelStore.settings.theme,
  set: (value: ThemeMode) => channelStore.setTheme(value),
})

// ---------- Správa dát ----------
type DataAction = 'reset' | 'clear'

const pendingAction = ref<DataAction>('reset')
const isDialogOpen = ref(false)

const dialogTexts: Record<DataAction, { title: string; message: string; confirm: string }> = {
  reset: {
    title: 'Obnoviť ukážkové dáta?',
    message: 'Všetky tvoje videá budú nahradené ukážkovými dátami.',
    confirm: 'Obnoviť',
  },
  clear: {
    title: 'Vymazať všetky videá?',
    message: 'Všetky videá budú natrvalo odstránené. Túto akciu nie je možné vrátiť.',
    confirm: 'Vymazať všetko',
  },
}

const dialogText = computed(() => dialogTexts[pendingAction.value])

function requestAction(action: DataAction): void {
  pendingAction.value = action
  isDialogOpen.value = true
}

function confirmAction(): void {
  if (pendingAction.value === 'reset') {
    videoStore.resetToDemo()
    uiStore.notify('Ukážkové dáta boli obnovené', 'info')
  } else {
    videoStore.clearAll()
    uiStore.notify('Všetky videá boli vymazané', 'info')
  }
}
</script>

<template>
  <div>
    <PageHeader title="Nastavenia" subtitle="Prispôsob si CreatorHub svojmu kanálu." />

    <v-row>
      <v-col cols="12" lg="7">
        <v-card class="pa-5 pa-sm-6">
          <h2 class="ch-section-title mb-5">Kanál</h2>
          <v-form ref="channelFormRef" @submit.prevent="saveChannel">
            <v-row>
              <v-col cols="12" sm="6">
                <v-text-field v-model="channelForm.name" label="Názov kanála" :rules="nameRules" />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model="channelForm.handle" label="Handle" :rules="handleRules" />
              </v-col>
            </v-row>

            <p class="settings__label">Mesačný cieľ: <strong>{{ channelForm.monthlyGoal }} videí</strong></p>
            <v-slider
              v-model="channelForm.monthlyGoal"
              :min="1"
              :max="30"
              :step="1"
              color="primary"
              thumb-label
              hide-details
              aria-label="Mesačný cieľ videí"
            />

            <div class="d-flex justify-end mt-6">
              <v-btn type="submit" color="primary" :disabled="!hasChanges" prepend-icon="mdi-content-save-outline">
                Uložiť zmeny
              </v-btn>
            </div>
          </v-form>
        </v-card>
      </v-col>

      <v-col cols="12" lg="5" class="d-flex flex-column ga-6">
        <v-card class="pa-5 pa-sm-6">
          <h2 class="ch-section-title mb-2">Vzhľad</h2>
          <p class="settings__hint mb-4">Zmena sa prejaví okamžite a zapamätá sa.</p>
          <v-btn-toggle v-model="themeMode" mandatory divided border variant="text" color="primary" rounded="lg">
            <v-btn value="dark" prepend-icon="mdi-weather-night">Tmavý</v-btn>
            <v-btn value="light" prepend-icon="mdi-white-balance-sunny">Svetlý</v-btn>
          </v-btn-toggle>
        </v-card>

        <v-card class="pa-5 pa-sm-6">
          <h2 class="ch-section-title mb-2">Dáta</h2>
          <p class="settings__hint mb-4">
            Videá sa ukladajú v prehliadači (localStorage). Aktuálne máš uložených
            <strong>{{ videoStore.totalCount }}</strong> videí.
          </p>
          <div class="d-flex flex-wrap ga-3">
            <v-btn variant="tonal" prepend-icon="mdi-database-refresh-outline" @click="requestAction('reset')">
              Obnoviť ukážkové dáta
            </v-btn>
            <v-btn variant="text" color="error" prepend-icon="mdi-delete-sweep-outline" @click="requestAction('clear')">
              Vymazať všetko
            </v-btn>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <ConfirmDialog
      v-model="isDialogOpen"
      :title="dialogText.title"
      :message="dialogText.message"
      :confirm-text="dialogText.confirm"
      :color="pendingAction === 'clear' ? 'error' : 'primary'"
      :icon="pendingAction === 'clear' ? 'mdi-delete-sweep-outline' : 'mdi-database-refresh-outline'"
      @confirm="confirmAction"
    />
  </div>
</template>

<style scoped>
.settings__label {
  margin: 8px 0 4px;
  font-size: 0.9rem;
  color: rgba(var(--v-theme-on-surface), 0.75);
}

.settings__hint {
  font-size: 0.9rem;
  color: rgba(var(--v-theme-on-surface), 0.6);
}
</style>
