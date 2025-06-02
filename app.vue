<script setup lang="ts">
import DefaultHeader from './components/DefaultHeader.vue'
import DefaultFooter from './components/DefaultFooter.vue'
</script>

<template>
  <div class="app">
    <NuxtLoadingIndicator
      :color="'#B3A3FF'"
      :height="3"
    />
    <NuxtLayout>
      <div class="bg" />
      <DefaultHeader />
      <main class="main">
        <NuxtPage />
      </main>
      <DefaultFooter />
    </NuxtLayout>
  </div>
</template>

<style scoped lang="scss">
.app {
  display: grid;
  grid-template-rows: 72px 1fr auto;
  min-height: 100svh;
  position: relative;

  @include phone_wide {
    grid-template-rows: 80px 1fr auto;
  }
}
</style>
