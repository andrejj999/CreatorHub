import { createRouter, createWebHashHistory } from 'vue-router'
import DashboardView from '@/views/DashboardView.vue'

// Rozšírenie typov – každá route má v meta svoj titulok
declare module 'vue-router' {
  interface RouteMeta {
    title: string
  }
}

const router = createRouter({
  // Hash história (#/cesta) – na GitHub Pages funguje aj refresh podstránky
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: DashboardView,
      meta: { title: 'Prehľad' },
    },
    {
      path: '/plan',
      name: 'board',
      // Lazy loading – kód stránky sa stiahne až pri prvej návšteve
      component: () => import('@/views/BoardView.vue'),
      meta: { title: 'Plán obsahu' },
    },
    {
      path: '/video/nove',
      name: 'video-create',
      component: () => import('@/views/VideoCreateView.vue'),
      meta: { title: 'Nové video' },
    },
    {
      path: '/video/:id',
      name: 'video-detail',
      component: () => import('@/views/VideoDetailView.vue'),
      props: true,
      meta: { title: 'Detail videa' },
    },
    {
      path: '/video/:id/upravit',
      name: 'video-edit',
      component: () => import('@/views/VideoEditView.vue'),
      props: true,
      meta: { title: 'Úprava videa' },
    },
    {
      path: '/kalendar',
      name: 'calendar',
      component: () => import('@/views/CalendarView.vue'),
      meta: { title: 'Kalendár' },
    },
    {
      path: '/statistiky',
      name: 'stats',
      component: () => import('@/views/StatsView.vue'),
      meta: { title: 'Štatistiky' },
    },
    {
      path: '/nastavenia',
      name: 'settings',
      component: () => import('@/views/SettingsView.vue'),
      meta: { title: 'Nastavenia' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { title: 'Stránka neexistuje' },
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = `${to.meta.title} · CreatorHub`
})

export default router
