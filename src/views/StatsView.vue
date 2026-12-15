<script setup lang="ts">
import { computed } from 'vue'
import BarList from '@/components/BarList.vue'
import EmptyState from '@/components/EmptyState.vue'
import PageHeader from '@/components/PageHeader.vue'
import StatCard from '@/components/StatCard.vue'
import { useStats } from '@/composables/useStats'
import { useVideoStore } from '@/stores/videoStore'

const videoStore = useVideoStore()
const {
  publishedThisMonth,
  inProgressCount,
  goalProgress,
  statusBars,
  platformBars,
  lastSixMonths,
  averagePerMonth,
  topTags,
} = useStats()

const maxMonthValue = computed(() => Math.max(1, ...lastSixMonths.value.map((month) => month.value)))

function barHeight(value: number): string {
  // Nenulová hodnota má aspoň malý stĺpec, nula sa nezobrazí
  return value === 0 ? '0%' : `${Math.max(4, (value / maxMonthValue.value) * 100)}%`
}
</script>

<template>
  <div>
    <PageHeader title="Štatistiky" subtitle="Ako sa darí tvojmu kanálu a kde sa zasekáva tvorba." />

    <v-row>
      <v-col cols="12" sm="6" lg="3">
        <StatCard title="Zverejnené celkom" :value="videoStore.videosByStatus.published.length" icon="mdi-check-all" color="status-published" />
      </v-col>
      <v-col cols="12" sm="6" lg="3">
        <StatCard title="Rozpracované" :value="inProgressCount" icon="mdi-progress-clock" color="status-editing" />
      </v-col>
      <v-col cols="12" sm="6" lg="3">
        <StatCard
          title="Priemer za mesiac"
          :value="averagePerMonth"
          icon="mdi-chart-line"
          color="info"
          hint="Za posledných 6 mesiacov"
        />
      </v-col>
      <v-col cols="12" sm="6" lg="3">
        <StatCard
          title="Mesačný cieľ"
          :value="`${goalProgress} %`"
          icon="mdi-target"
          hint="Zverejnené tento mesiac"
        />
      </v-col>
    </v-row>

    <v-row class="mt-2">
      <v-col cols="12" lg="7">
        <v-card class="pa-5 h-100">
          <h2 class="ch-section-title">Zverejnené videá po mesiacoch</h2>
          <p class="stats__caption">Tento mesiac: {{ publishedThisMonth }}</p>

          <div class="month-chart" role="img" aria-label="Graf zverejnených videí za posledných 6 mesiacov">
            <div v-for="month in lastSixMonths" :key="month.key" class="month-chart__column">
              <span class="month-chart__value">{{ month.value }}</span>
              <div class="month-chart__track">
                <div class="month-chart__bar" :style="{ height: barHeight(month.value) }" />
              </div>
              <span class="month-chart__label">{{ month.label }}</span>
            </div>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" lg="5">
        <v-card class="pa-5 h-100">
          <h2 class="ch-section-title mb-5">Videá podľa fázy</h2>
          <BarList :items="statusBars" />
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card class="pa-5 h-100">
          <h2 class="ch-section-title mb-5">Typ obsahu</h2>
          <BarList :items="platformBars" />
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card class="pa-5 h-100">
          <h2 class="ch-section-title mb-5">Najčastejšie tagy</h2>
          <div v-if="topTags.length" class="d-flex flex-wrap ga-2">
            <v-chip v-for="item in topTags" :key="item.tag" variant="tonal" color="primary">
              #{{ item.tag }}
              <span class="stats__tag-count">{{ item.count }}</span>
            </v-chip>
          </div>
          <EmptyState v-else dense icon="mdi-tag-off-outline" title="Zatiaľ žiadne tagy" />
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<style scoped>
.stats__caption {
  margin-top: 4px;
  font-size: 0.85rem;
  color: rgba(var(--v-theme-on-surface), 0.55);
}

.stats__tag-count {
  margin-left: 8px;
  padding: 0 7px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  background: rgba(var(--v-theme-primary), 0.2);
}

.month-chart {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 14px;
  height: 260px;
  margin-top: 24px;
}

.month-chart__column {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.month-chart__value {
  font-weight: 800;
  font-size: 0.95rem;
  font-variant-numeric: tabular-nums;
}

.month-chart__track {
  position: relative;
  flex: 1;
  width: 100%;
  max-width: 56px;
  border-radius: 12px;
  background: rgba(var(--v-theme-on-surface), 0.05);
}

.month-chart__bar {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  border-radius: 12px;
  background: var(--ch-gradient);
  transition: height 0.4s ease;
}

.month-chart__label {
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: capitalize;
  color: rgba(var(--v-theme-on-surface), 0.6);
}
</style>
