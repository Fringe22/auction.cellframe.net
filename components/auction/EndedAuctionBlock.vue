<script setup lang="ts">
import AuctionAccordion from '~/components/auction/AuctionAccordion.vue'
import DefaultLabel from '~/components/UI/DefaultLabel.vue'
import type { Auction } from '~/types/auction'

const props = defineProps( {
  auctionList: {
    type: Object as PropType<Auction[]>,
    default: () => {}
  }
} )
</script>

<template>
  <div class="ended-auction-block">
    <div class="ended-auction-block__header d-flex al-c jc-c">
      <p class="ended-auction-block__title h28-bold">
        {{ props.auctionList[0].auction_title }}
      </p>
      <DefaultLabel
        :text="'Ended'"
        :status="'ended'"
      />
    </div>
    <p class="h14 ended-auction-block__date t-gray">
      Leasing: May 25, 2025 - August 1, 2026
    </p>
    <div class="ended-auction-block__auctions">
      <AuctionAccordion :projects="props.auctionList[0].projects || []">
        <template #winner>
          <span class="h14-bold t-green">
            WINNER
          </span>
        </template>
        <template #action>
          <span class="t-green h14">
            WINNER
          </span>
        </template>
      </AuctionAccordion>
    </div>
  </div>
</template>

<style scoped lang="scss">
.ended-auction-block {
  &__header {
    gap: 32px;
  }

  &__date {
    margin-top: 16px;
  }

  &__auctions {
    margin-top: 24px;
  }
}
</style>
