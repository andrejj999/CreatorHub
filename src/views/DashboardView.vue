<script setup lang="ts">
import { computed } from 'vue'
import BarList from '@/components/BarList.vue'
import EmptyState from '@/components/EmptyState.vue'
import PageHeader from '@/components/PageHeader.vue'
import StatCard from '@/components/StatCard.vue'
import VideoCard from '@/components/VideoCard.vue'
import { useStats } from '@/composables/useStats'
import { useChannelStore } from '@/stores/channelStore'
import { useVideoStore } from '@/stores/videoStore'

const videoStore = useVideoStore()
const channelStore = useChannelStore()
const { publishedThisMonth, inProgressCount, goalProgress, statusBars } = useStats()

const upcoming = computed(() => videoStore.upcomingUploads.slice(0, 5))
const ideasCount = computed(() => videoStore.videosByStatus.idea.length)
const remainingToGoal = computed(() =>
  Math.max(0, channelStore.settings.monthlyGoal - publishedThisMonth.value),
)
</script>

<template>
  <div class="dashboard">
    <PageHeader
      :title="`Vitaj späť, ${channelStore.settings.name}`"
      subtitle="Tu je prehľad tvojho obsahu a toho, čo ťa čaká."
    >
      <template #actions>
        <v-btn :to="{ name: 'board' }" variant="tonal" prepend-icon="mdi-view-column-outline">
          Plán obsahu
        </v-btn>
        <v-btn :to="{ name: 'video-create' }" color="primary" prepend-icon="mdi-plus">Nové video</v-btn>
      </template>
    </PageHeader>

    <v-row>
      <v-col cols="12" sm="6" lg="3">
        <StatCard title="Všetky videá" :value="videoStore.totalCount" icon="mdi-filmstrip-box-multiple" />
      </v-col>
      <v-col cols="12" sm="6" lg="3">
        <StatCard
          title="Rozpracované"
          :value="inProgressCount"
          icon="mdi-progress-clock"
          color="status-editing"
          hint="Nahrávanie a strih"
        />
      </v-col>
      <v-col cols="12" sm="6" lg="3">
        <StatCard
          title="Tento mesiac"
          :value="`${publishedThisMonth} / ${channelStore.settings.monthlyGoal}`"
          icon="mdi-check-decagram-outline"
          color="status-published"
          hint="Zverejnené / mesačný cieľ"
        />
      </v-col>
      <v-col cols="12" sm="6" lg="3">
        <StatCard
          title="Nápady v zásobe"
          :value="ideasCount"
          icon="mdi-lightbulb-on-outline"
          color="status-idea"
          hint="Čakajú na spracovanie"
        />
      </v-col>
    </v-row>

    <v-row class="mt-2">
      <v-col cols="12" lg="8">
        <v-card class="pa-5 h-100">
          <div class="d-flex align-center justify-space-between mb-4">
            <h2 class="ch-section-title">Najbližšie uploady</h2>
            <v-btn :to="{ name: 'calendar' }" variant="text" size="small" append-icon="mdi-arrow-right">
              Kalendár
            </v-btn>
          </div>

          <div v-if="upcoming.length" class="dashboard__list">
            <VideoCard v-for="video in upcoming" :key="video.id" :video="video" compact />
          </div>
          <EmptyState
            v-else
            icon="mdi-calendar-blank-outline"
            title="Nič naplánované"
            text="Pridaj videu dátum zverejnenia a zobrazí sa tu."
          >
            <v-btn :to="{ name: 'video-create' }" color="primary" variant="tonal">Naplánovať video</v-btn>
          </EmptyState>
        </v-card>
      </v-col>

      <v-col cols="12" lg="4" class="d-flex flex-column ga-6">
        <v-card class="goal-card pa-6">
          <p class="goal-card__label">Mesačný cieľ</p>
          <div class="d-flex align-center ga-5 mt-3">
            <v-progress-circular :model-value="goalProgress" size="96" width="9" color="white">
              <span class="goal-card__percent">{{ goalProgress }}%</span>
            </v-progress-circular>
            <div>
              <p class="goal-card__value">{{ publishedThisMonth }} z {{ channelStore.settings.monthlyGoal }}</p>
              <p class="goal-card__hint">
                {{ remainingToGoal === 0 ? 'Cieľ splnený, skvelá práca!' : `Ešte ${remainingToGoal} do cieľa` }}
              </p>
            </div>
          </div>
        </v-card>

        <v-card class="pa-5 flex-grow-1">
          <div class="d-flex align-center justify-space-between mb-4">
            <h2 class="ch-section-title">Pipeline</h2>
            <v-btn :to="{ name: 'stats' }" variant="text" size="small" append-icon="mdi-arrow-right">
              Štatistiky
            </v-btn>
          </div>
          <BarList :items="statusBars" />
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<style scoped>
.dashboard__list {
  display: grid;
  gap: 10px;
}

.goal-card {
  color: #fff;
  border: none !important;
  background:
    radial-gradient(circle at 100% 0%, rgba(255, 255, 255, 0.22), transparent 45%),
    var(--ch-gradient) !important;
}

.goal-card__label {
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  opacity: 0.85;
}

.goal-card__percent {
  font-weight: 800;
  font-size: 1.15rem;
}

.goal-card__value {
  font-size: 1.6rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.goal-card__hint {
  opacity: 0.85;
  font-size: 0.9rem;
}
</style>
