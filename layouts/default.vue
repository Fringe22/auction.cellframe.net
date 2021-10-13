<template>
  <div>
    <app-header />
    <section class="main-content">
      <div class="container">
        <Nuxt />
      </div>
    </section>
  </div>
</template>

<script>
import AppHeader from '~/components/AppHeader.vue'
export default {
  name: 'CellAuction',
  components: {
    AppHeader
  }
}
</script>
