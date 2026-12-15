# CreatorHub

**Plánovač obsahu pre YouTuberov a streamerov.** Webová aplikácia vo Vue.js 3, v ktorej si tvorca plánuje videá od nápadu až po zverejnenie: kanban tabuľa (Nápad → Nahrávanie → Strih → Zverejnené), kalendár uploadov, štatistiky a mesačný cieľ kanála.

Semestrálny projekt – predmet **Frontendové technológie**.

## Technológie

| Technológia | Použitie |
|---|---|
| **Vue.js 3** (Composition API, `<script setup>`) | celá aplikácia |
| **Vue Router 4** | 9 podstránok, hash história pre GitHub Pages |
| **Pinia** | state management (3 store-y) |
| **TypeScript** | typy dát, props, emits, store-ov |
| **Vuetify 3** | UI komponenty, vlastná tmavá a svetlá téma |
| **HTML 5** | sémantické značky, natívne Drag and Drop API |
| **CSS 3** | grid, flexbox, prechody, vlastné grafy bez knižnice |
| **localStorage** | perzistentné ukladanie dát |

## Spustenie

Potrebuješ **Node.js 20.19+ alebo 22.12+**.

```bash
npm install      # inštalácia balíčkov
npm run dev      # vývojový server – http://localhost:5173
npm run build    # kontrola typov + produkčný build do priečinka dist/
npm run preview  # náhľad produkčného buildu
```

## Nasadenie na GitHub Pages

1. Vytvor na GitHube **verejný** repozitár a nahraj doň celý projekt (bez `node_modules` a `dist`).
2. V repozitári otvor **Settings → Pages** a v časti **Build and deployment → Source** zvoľ **GitHub Actions**.
3. Každý push do vetvy `main` spustí workflow `.github/workflows/deploy.yml`, ktorý stránku zostaví a nasadí.
4. Adresa stránky bude `https://<tvoje-meno>.github.io/<nazov-repozitara>/`.

Vďaka `base: './'` vo `vite.config.ts` a hash routeru funguje stránka pri ľubovoľnom názve repozitára aj po obnovení podstránky.

## Štruktúra projektu

```
src/
├── components/          znovupoužiteľné komponenty
│   └── layout/          AppNavigation (bočné menu)
├── composables/         znovupoužiteľná logika (filtre, štatistiky, kalendár, debounce)
├── constants/           konfigurácia fáz, platforiem, farieb, navigácie
├── data/                ukážkové dáta pre prvé spustenie
├── plugins/             nastavenie Vuetify a tém
├── repositories/        vrstva úložiska (rozhranie + localStorage implementácia)
├── router/              routes
├── stores/              Pinia store-y
├── types/               TypeScript typy
├── utils/               pomocné funkcie (dátumy, videá)
└── views/               podstránky
```

## Splnenie kritérií

### Podstránky (Vue Router)

| Cesta | Stránka |
|---|---|
| `#/` | Prehľad (dashboard) |
| `#/plan` | Plán obsahu – kanban tabuľa |
| `#/video/nove` | Nové video (podporuje `?status=` a `?date=`) |
| `#/video/:id` | Detail videa |
| `#/video/:id/upravit` | Úprava videa |
| `#/kalendar` | Kalendár uploadov |
| `#/statistiky` | Štatistiky |
| `#/nastavenia` | Nastavenia |
| `#/*` | 404 |

Použité: pomenované routes, dynamický parameter `:id` odovzdávaný ako prop (`props: true`), query parametre, lazy loading stránok, `meta.title` + `afterEach` pre titulok karty, `router-link` a programová navigácia `router.push`.

### State management (Pinia, setup syntax)

- `videoStore`: videá; gettery `videosByStatus`, `allTags`, `upcomingUploads`, `getById`; akcie `addVideo`, `updateVideo`, `moveVideo`, `deleteVideo`, `resetToDemo`, `clearAll`
- `channelStore`: názov kanála, handle, mesačný cieľ, téma
- `uiStore`: globálne notifikácie (snackbar)

Komponenty menia stav **iba cez akcie**.

### Znovupoužiteľné komponenty (12)

| Komponent | Kde sa používa | Komunikácia |
|---|---|---|
| `VideoCard` | Plán obsahu, Prehľad, Kalendár | props + emit `move`, `delete` |
| `StatusBadge` | VideoCard, Detail, VideoForm | props |
| `ThumbnailPreview` | VideoCard, Detail, VideoForm | props |
| `KanbanColumn` | 4× na tabuli | props + slot + emit `drop-video`, `add` |
| `StatCard` | Prehľad, Štatistiky | props |
| `BarList` | Prehľad, Štatistiky (2×) | props |
| `VideoForm` | Nové video, Úprava videa | props + emit `submit`, `cancel` |
| `TagInput` | VideoForm | vlastný **v-model** (`defineModel`) |
| `SearchFilter` | Plán obsahu | dva v-modely: `v-model:search`, `v-model:tags` |
| `ConfirmDialog` | Plán obsahu, Detail, Nastavenia | **v-model** + emit `confirm` |
| `PageHeader` | každá stránka | props + pomenovaný slot `actions` |
| `EmptyState` | Prehľad, Kalendár, Detail, KanbanColumn… | props + slot |

### Vue Style Guide

- viacslovné názvy komponentov v PascalCase (`VideoCard`, nie `Card`)
- detailné definície props s typmi a predvolenými hodnotami
- každý `v-for` má `:key`, `v-if` nie je na tom istom elemente ako `v-for`
- props sa nikdy nemenia v komponente – formuláre pracujú s lokálnou kópiou
- udalosti v `camelCase` v skripte, `kebab-case` v šablóne
- scoped štýly v komponentoch

### Bez chýb a varovaní

`npm run build` prechádza kontrolou typov (`vue-tsc`) aj buildom bez chýb a varovaní. Konzola prehliadača je na všetkých podstránkach prázdna (overené vo vývojovom režime, kde Vue vypisuje všetky varovania).

## Plusové body

- **Perzistentné úložisko**: dáta sa ukladajú do localStorage cez vrstvu `repositories/`.
- **SOLID**:
  - *S*: logika je rozdelená do composables (`useStats`, `useVideoFilters`, `useCalendar`), store-ov a utilít; komponenty len zobrazujú.
  - *O*: fázy a platformy sú definované v `constants/` – novú fázu pridáš bez zmeny komponentov.
  - *D*: store-y závisia od rozhrania `Repository<T>`, nie od localStorage. Výmena úložiska (napr. za REST API) = nová trieda + zmena v `repositories/index.ts`.
- **Optimalizovaná práca s dátami**:
  - `Map` pre vyhľadanie videa podľa id v O(1)
  - zoskupenie videí podľa fázy jedným prechodom
  - mapa dátum → videá pre kalendár
  - debounce vyhľadávania
  - `computed` cache
  - lazy loading podstránok
  - registrácia len použitých Vuetify komponentov
  - rozdelenie knižníc do samostatných chunkov
- **TypeScript**: celý projekt vrátane `.vue` súborov.
- **Vuetify**: layout, navigácia, karty, formuláre s validáciou, dialógy, menu, snackbar, vlastné témy.
