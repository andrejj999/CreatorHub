import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify, type ThemeDefinition } from 'vuetify'
import { sk } from 'vuetify/locale'
// Registrujeme len komponenty, ktoré aplikácia naozaj používa – menší výsledný bundle
import {
  VApp,
  VAppBar,
  VAppBarNavIcon,
  VAutocomplete,
  VAvatar,
  VBtn,
  VBtnToggle,
  VCard,
  VCardActions,
  VCardItem,
  VCardText,
  VCardTitle,
  VChip,
  VCol,
  VDialog,
  VDivider,
  VForm,
  VIcon,
  VList,
  VListItem,
  VListSubheader,
  VMain,
  VMenu,
  VNavigationDrawer,
  VProgressCircular,
  VRow,
  VSelect,
  VSlider,
  VSnackbar,
  VSpacer,
  VTextarea,
  VTextField,
} from 'vuetify/components'

const components = {
  VApp,
  VAppBar,
  VAppBarNavIcon,
  VAutocomplete,
  VAvatar,
  VBtn,
  VBtnToggle,
  VCard,
  VCardActions,
  VCardItem,
  VCardText,
  VCardTitle,
  VChip,
  VCol,
  VDialog,
  VDivider,
  VForm,
  VIcon,
  VList,
  VListItem,
  VListSubheader,
  VMain,
  VMenu,
  VNavigationDrawer,
  VProgressCircular,
  VRow,
  VSelect,
  VSlider,
  VSnackbar,
  VSpacer,
  VTextarea,
  VTextField,
}

/** Tmavá téma – predvolená, inšpirovaná štúdiom pre tvorcov */
const creatorDark: ThemeDefinition = {
  dark: true,
  colors: {
    background: '#0e0e13',
    surface: '#16161d',
    'surface-bright': '#20202a',
    'surface-variant': '#2b2b36',
    'on-surface-variant': '#d4d4de',
    primary: '#ff3d68',
    secondary: '#8b5cf6',
    info: '#38bdf8',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    'status-idea': '#f5b942',
    'status-recording': '#ff5c7a',
    'status-editing': '#a78bfa',
    'status-published': '#34d399',
  },
  variables: {
    'border-color': '#ffffff',
    'border-opacity': 0.08,
  },
}

/** Svetlá téma */
const creatorLight: ThemeDefinition = {
  dark: false,
  colors: {
    background: '#f4f4f8',
    surface: '#ffffff',
    'surface-bright': '#ffffff',
    'surface-variant': '#e9e9f0',
    'on-surface-variant': '#3f3f4a',
    primary: '#e11d48',
    secondary: '#7c3aed',
    info: '#0284c7',
    success: '#16a34a',
    warning: '#d97706',
    error: '#dc2626',
    'status-idea': '#d97706',
    'status-recording': '#e11d48',
    'status-editing': '#7c3aed',
    'status-published': '#059669',
  },
  variables: {
    'border-color': '#18181b',
    'border-opacity': 0.1,
  },
}

const fieldDefaults = { variant: 'outlined', density: 'comfortable', color: 'primary' } as const

export default createVuetify({
  components,
  locale: {
    locale: 'sk',
    messages: { sk },
  },
  theme: {
    defaultTheme: 'creatorDark',
    themes: { creatorDark, creatorLight },
  },
  defaults: {
    VCard: { rounded: 'xl', flat: true, border: true },
    VBtn: { rounded: 'lg' },
    VChip: { rounded: 'lg' },
    VTextField: fieldDefaults,
    VTextarea: fieldDefaults,
    VSelect: fieldDefaults,
    VAutocomplete: fieldDefaults,
  },
})
