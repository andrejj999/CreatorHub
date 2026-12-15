<script setup lang="ts">
import AppNavigation from '@/components/layout/AppNavigation.vue'
import { useChannelStore } from '@/stores/channelStore'
import { useUiStore } from '@/stores/uiStore'

const channelStore = useChannelStore()
const uiStore = useUiStore()
</script>

<template>
  <v-app :theme="channelStore.themeName">
    <AppNavigation />

    <v-main>
      <div class="app-content">
        <router-view v-slot="{ Component, route }">
          <transition name="page" mode="out-in">
            <component :is="Component" :key="route.fullPath" />
          </transition>
        </router-view>
      </div>
    </v-main>

    <v-snackbar
      :model-value="uiStore.snackbar.visible"
      :color="uiStore.snackbar.color"
      :timeout="3000"
      :close-on-back="false"
      location="bottom right"
      rounded="lg"
      @update:model-value="uiStore.closeSnackbar"
    >
      {{ uiStore.snackbar.text }}
    </v-snackbar>
  </v-app>
</template>

<style scoped>
.app-content {
  max-width: 1440px;
  margin: 0 auto;
  padding: 32px clamp(16px, 3vw, 40px) 56px;
}
</style>
