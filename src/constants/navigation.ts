export interface NavItem {
  title: string
  icon: string
  routeName: string
}

export const NAV_ITEMS: readonly NavItem[] = [
  { title: 'Prehľad', icon: 'mdi-view-dashboard-outline', routeName: 'dashboard' },
  { title: 'Plán obsahu', icon: 'mdi-view-column-outline', routeName: 'board' },
  { title: 'Kalendár', icon: 'mdi-calendar-month-outline', routeName: 'calendar' },
  { title: 'Štatistiky', icon: 'mdi-chart-box-outline', routeName: 'stats' },
  { title: 'Nastavenia', icon: 'mdi-cog-outline', routeName: 'settings' },
]
