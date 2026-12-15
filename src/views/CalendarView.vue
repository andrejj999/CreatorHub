<script setup lang="ts">
import { computed } from 'vue'
import EmptyState from '@/components/EmptyState.vue'
import PageHeader from '@/components/PageHeader.vue'
import VideoCard from '@/components/VideoCard.vue'
import { useCalendar, WEEKDAY_LABELS } from '@/composables/useCalendar'
import { STATUS_CONFIG } from '@/constants/statuses'
import { useVideoStore } from '@/stores/videoStore'
import type { Video } from '@/types/video'
import { sortByPublishDate } from '@/utils/videos'

const MAX_VISIBLE_PER_DAY = 3

const videoStore = useVideoStore()
const { monthLabel, monthKey, days, nextMonth, previousMonth, goToToday } = useCalendar()

/**
 * Mapa dátum → videá. Vytvorí sa raz pri zmene dát,
 * každá bunka kalendára potom hľadá v O(1) namiesto prechádzania všetkých videí.
 */
const videosByDate = computed(() => {
  const map = new Map<string, Video[]>()
  for (const video of videoStore.videos) {
    if (!video.publishDate) continue
    const list = map.get(video.publishDate)
    if (list) list.push(video)
    else map.set(video.publishDate, [video])
  }
  return map
})

const videosThisMonth = computed(() =>
  sortByPublishDate(videoStore.videos.filter((video) => video.publishDate?.startsWith(monthKey.value))),
)

function videosOn(iso: string): Video[] {
  return videosByDate.value.get(iso) ?? []
}
</script>

<template>
  <div class="calendar">
    <PageHeader title="Kalendár uploadov" subtitle="Kedy čo vychádza – klikni na deň a naplánuj nové video.">
      <template #actions>
        <v-btn variant="tonal" @click="goToToday">Dnes</v-btn>
      </template>
    </PageHeader>

    <v-card class="pa-3 pa-sm-5">
      <div class="calendar__toolbar">
        <v-btn icon="mdi-chevron-left" variant="text" aria-label="Predchádzajúci mesiac" @click="previousMonth" />
        <h2 class="calendar__month">{{ monthLabel }}</h2>
        <v-btn icon="mdi-chevron-right" variant="text" aria-label="Nasledujúci mesiac" @click="nextMonth" />
      </div>

      <div class="calendar__grid">
        <div v-for="label in WEEKDAY_LABELS" :key="label" class="calendar__weekday">
          {{ label }}
        </div>

        <div
          v-for="day in days"
          :key="day.iso"
          class="calendar__day"
          :class="{
            'calendar__day--outside': !day.inCurrentMonth,
            'calendar__day--today': day.isToday,
            'calendar__day--weekend': day.isWeekend,
          }"
        >
          <div class="calendar__day-head">
            <span class="calendar__day-number">{{ day.dayOfMonth }}</span>
            <router-link
              :to="{ name: 'video-create', query: { date: day.iso } }"
              class="calendar__add"
              :aria-label="`Naplánovať video na ${day.iso}`"
            >
              <v-icon icon="mdi-plus" size="16" />
            </router-link>
          </div>

          <router-link
            v-for="video in videosOn(day.iso).slice(0, MAX_VISIBLE_PER_DAY)"
            :key="video.id"
            :to="{ name: 'video-detail', params: { id: video.id } }"
            class="calendar__event"
            :style="{ '--event-color': `rgb(var(--v-theme-${STATUS_CONFIG[video.status].color}))` }"
            :title="video.title"
          >
            <span class="calendar__event-dot" />
            <span class="calendar__event-title">{{ video.title }}</span>
          </router-link>
          <span v-if="videosOn(day.iso).length > MAX_VISIBLE_PER_DAY" class="calendar__more">
            +{{ videosOn(day.iso).length - MAX_VISIBLE_PER_DAY }} ďalšie
          </span>
        </div>
      </div>
    </v-card>

    <v-card class="pa-5 mt-6">
      <h2 class="ch-section-title mb-4">Tento mesiac ({{ videosThisMonth.length }})</h2>
      <div v-if="videosThisMonth.length" class="calendar__list">
        <VideoCard v-for="video in videosThisMonth" :key="video.id" :video="video" compact />
      </div>
      <EmptyState
        v-else
        icon="mdi-calendar-blank-outline"
        title="V tomto mesiaci nie je nič naplánované"
        text="Klikni na + pri ľubovoľnom dni a pridaj video."
      />
    </v-card>
  </div>
</template>

<style scoped>
.calendar__toolbar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 16px;
}

.calendar__month {
  min-width: 200px;
  text-align: center;
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: -0.01em;
}

.calendar__grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 6px;
}

.calendar__weekday {
  padding: 4px 8px 8px;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: rgba(var(--v-theme-on-surface), 0.5);
}

.calendar__day {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-height: 118px;
  padding: 8px;
  border-radius: 12px;
  background: rgba(var(--v-theme-on-surface), 0.03);
  border: 1px solid transparent;
  transition: border-color 0.15s ease;
}

.calendar__day:hover {
  border-color: rgba(var(--v-border-color), 0.16);
}

.calendar__day--weekend {
  background: rgba(var(--v-theme-on-surface), 0.05);
}

.calendar__day--outside {
  opacity: 0.4;
}

.calendar__day--today {
  border-color: rgb(var(--v-theme-primary));
  background: rgba(var(--v-theme-primary), 0.08);
}

.calendar__day-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.calendar__day-number {
  font-weight: 700;
  font-size: 0.88rem;
}

.calendar__day--today .calendar__day-number {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: rgb(var(--v-theme-primary));
  color: #fff;
}

.calendar__add {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 8px;
  color: inherit;
  opacity: 0;
  transition: opacity 0.15s ease;
}

.calendar__day:hover .calendar__add,
.calendar__add:focus-visible {
  opacity: 0.7;
}

.calendar__add:hover {
  opacity: 1;
  background: rgba(var(--v-theme-on-surface), 0.08);
}

.calendar__event {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 6px;
  border-radius: 7px;
  font-size: 0.75rem;
  font-weight: 600;
  color: inherit;
  text-decoration: none;
  background: color-mix(in srgb, var(--event-color) 16%, transparent);
  transition: background 0.15s ease;
}

.calendar__event:hover {
  background: color-mix(in srgb, var(--event-color) 28%, transparent);
}

.calendar__event-dot {
  flex: 0 0 8px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--event-color);
}

.calendar__event-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.calendar__more {
  padding-left: 6px;
  font-size: 0.72rem;
  color: rgba(var(--v-theme-on-surface), 0.6);
}

.calendar__list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 420px), 1fr));
  gap: 10px;
}

/* Na úzkych displejoch ostanú v bunke len farebné bodky */
@media (max-width: 760px) {
  .calendar__grid {
    gap: 3px;
  }

  .calendar__day {
    min-height: 64px;
    padding: 5px;
  }

  .calendar__event {
    padding: 2px;
    background: none;
  }

  .calendar__event-title,
  .calendar__more,
  .calendar__add {
    display: none;
  }

  .calendar__weekday {
    padding: 4px 2px;
    text-align: center;
  }
}
</style>
