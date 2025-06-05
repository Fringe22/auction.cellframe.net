<script setup lang="ts">
import AuctionAccordion from '~/components/auction/AuctionAccordion.vue'
import type { Project } from '~/types/project'

const props = defineProps( {
  projects: {
    type: Array as PropType<Project[]>,
    default: () => [],
  }
} )
</script>

<template>
  <div class="active-auction-block">
    <div class="active-auction-block__header">
      <p class="active-auction-block__title h42-bold">
        Active
        <span class="t-accent">Auction</span>
      </p>
      <p class="h16-light active-auction-block__date">Leasing: May 25, 2025 - August 1, 2026</p>
    </div>
    <div class="active-auction-block__auctions">
      <AuctionAccordion :projects="props.projects" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.active-auction-block {
  &__date {
    margin-top: 16px;
  }
  &__auctions {
    margin-top: 24px;
  }
}
</style>
