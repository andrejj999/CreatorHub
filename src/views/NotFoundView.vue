<template>
  <div class="not-found">
    <p class="not-found__code ch-gradient-text">404</p>
    <h1 class="not-found__title">Táto stránka neexistuje</h1>
    <p class="not-found__text">Možno sa odkaz zmenil alebo si sa pomýlil v adrese.</p>
    <v-btn :to="{ name: 'dashboard' }" color="primary" size="large" prepend-icon="mdi-home-outline" class="mt-6">
      Späť na prehľad
    </v-btn>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 10vh 16px;
}

.not-found__code {
  font-size: clamp(5rem, 16vw, 9rem);
  font-weight: 900;
  letter-spacing: -0.06em;
  line-height: 1;
}

.not-found__title {
  margin-top: 12px;
  font-size: 1.6rem;
  font-weight: 800;
}

.not-found__text {
  margin-top: 6px;
  color: rgba(var(--v-theme-on-background), 0.6);
}
</style>
