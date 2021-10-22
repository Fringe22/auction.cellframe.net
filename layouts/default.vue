<template>
  <div>
    <app-header />
    <section class="app-content">
      <div class="flex-container">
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

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style lang="sass" scoped>
@import "/assets/utilities/_component-variables.sass"

.app-content
  padding: 32px
  +mobile
    padding: 0
  .flex-container
    @include flexbox(column, center, center)
    margin: auto
    padding: 5em 0em
    +mobile
      padding: 0em $margin

</style>
