<script setup lang="ts">
/**
 * Potvrdzovací dialóg. Otvorenie sa ovláda cez v-model (boolean),
 * potvrdenie sa oznámi rodičovi udalosťou `confirm`.
 */
const open = defineModel<boolean>({ required: true })

withDefaults(
  defineProps<{
    title: string
    message: string
    confirmText?: string
    color?: string
    icon?: string
  }>(),
  {
    confirmText: 'Potvrdiť',
    color: 'error',
    icon: 'mdi-alert-circle-outline',
  },
)

const emit = defineEmits<{
  confirm: []
}>()

function handleConfirm(): void {
  emit('confirm')
  open.value = false
}
</script>

<template>
  <v-dialog v-model="open" max-width="440">
    <v-card class="pa-2">
      <v-card-item>
        <template #prepend>
          <v-avatar :color="color" variant="tonal" rounded="lg">
            <v-icon :icon="icon" />
          </v-avatar>
        </template>
        <v-card-title class="font-weight-bold">{{ title }}</v-card-title>
      </v-card-item>

      <v-card-text class="confirm-dialog__message">{{ message }}</v-card-text>

      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="open = false">Zrušiť</v-btn>
        <v-btn :color="color" variant="flat" @click="handleConfirm">{{ confirmText }}</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.confirm-dialog__message {
  color: rgba(var(--v-theme-on-surface), 0.72);
  line-height: 1.55;
}
</style>
