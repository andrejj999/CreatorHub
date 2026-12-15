<script setup lang="ts">
import { ref, watch } from 'vue'
import { useDisplay } from 'vuetify'
import { NAV_ITEMS } from '@/constants/navigation'
import { useChannelStore } from '@/stores/channelStore'

/** Bočná navigácia (na mobile vysúvacia s horným panelom). */
const channelStore = useChannelStore()
const { mdAndDown } = useDisplay()

const drawer = ref(!mdAndDown.value)

watch(mdAndDown, (isSmallScreen) => {
  drawer.value = !isSmallScreen
})
</script>

<template>
  <v-app-bar v-if="mdAndDown" flat border="b" density="comfortable">
    <v-app-bar-nav-icon aria-label="Otvoriť menu" @click="drawer = !drawer" />
    <router-link :to="{ name: 'dashboard' }" class="brand brand--bar">
      <span class="brand__logo"><v-icon icon="mdi-play" size="18" /></span>
      <span class="brand__name">CreatorHub</span>
    </router-link>
    <v-spacer />
    <v-btn
      :icon="channelStore.settings.theme === 'dark' ? 'mdi-white-balance-sunny' : 'mdi-weather-night'"
      aria-label="Prepnúť tému"
      @click="channelStore.toggleTheme"
    />
  </v-app-bar>

  <v-navigation-drawer
    v-model="drawer"
    :temporary="mdAndDown"
    :permanent="!mdAndDown"
    width="272"
    class="app-drawer"
  >
    <router-link :to="{ name: 'dashboard' }" class="brand">
      <span class="brand__logo"><v-icon icon="mdi-play" size="20" /></span>
      <span>
        <span class="brand__name">CreatorHub</span>
        <span class="brand__tagline">Plánovač obsahu</span>
      </span>
    </router-link>

    <div class="px-4 pb-2">
      <v-btn :to="{ name: 'video-create' }" color="primary" size="large" block prepend-icon="mdi-plus">
        Nové video
      </v-btn>
    </div>

    <v-list nav color="primary" class="px-3">
      <v-list-item
        v-for="item in NAV_ITEMS"
        :key="item.routeName"
        :to="{ name: item.routeName }"
        :prepend-icon="item.icon"
        :title="item.title"
        rounded="lg"
      />
    </v-list>

    <template #append>
      <div class="channel-card">
        <v-avatar size="40" class="channel-card__avatar">{{ channelStore.initials }}</v-avatar>
        <div class="channel-card__text">
          <p class="channel-card__name">{{ channelStore.settings.name }}</p>
          <p class="channel-card__handle">{{ channelStore.settings.handle }}</p>
        </div>
        <v-btn
          :icon="channelStore.settings.theme === 'dark' ? 'mdi-white-balance-sunny' : 'mdi-weather-night'"
          variant="text"
          size="small"
          aria-label="Prepnúť tému"
          @click="channelStore.toggleTheme"
        />
      </div>
    </template>
  </v-navigation-drawer>
</template>

<style scoped>
.app-drawer {
  background: rgb(var(--v-theme-surface)) !important;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 22px 20px 18px;
  color: inherit;
  text-decoration: none;
}

.brand--bar {
  padding: 0 8px;
}

.brand__logo {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  color: #fff;
  background: var(--ch-gradient);
  box-shadow: 0 8px 20px -8px rgba(var(--v-theme-primary), 0.8);
}

.brand--bar .brand__logo {
  width: 32px;
  height: 32px;
  border-radius: 10px;
}

.brand__name {
  display: block;
  font-weight: 800;
  font-size: 1.12rem;
  letter-spacing: -0.02em;
}

.brand__tagline {
  display: block;
  font-size: 0.75rem;
  color: rgba(var(--v-theme-on-surface), 0.55);
}

.channel-card {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 12px;
  padding: 12px;
  border-radius: 16px;
  background: rgba(var(--v-theme-on-surface), 0.04);
}

.channel-card__avatar {
  color: #fff;
  font-weight: 800;
  font-size: 0.9rem;
  background: var(--ch-gradient);
}

.channel-card__text {
  flex: 1;
  min-width: 0;
}

.channel-card__name {
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.channel-card__handle {
  font-size: 0.8rem;
  color: rgba(var(--v-theme-on-surface), 0.55);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
