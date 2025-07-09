<script setup lang="ts">
import AuctionAccordion from '~/components/auction/AuctionAccordion.vue'
import DefaultLabel from '~/components/UI/DefaultLabel.vue'
import type { Auction } from '~/types/auction'

const props = defineProps( {
  auction: {
    type: Object as PropType<Auction>,
    default: () => {}
  }
} )

function formatDate( dateString: string ): string {
  if( !dateString ) return ''
  const date = new Date( dateString )
  return date.toLocaleDateString( 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  } )
}

const startDate = computed( () => {
  return formatDate( props.auction?.start_time || '' )
} )

const endDate = computed( () => {
  return formatDate( props.auction?.end_time_formal || '' )
} )
</script>

<template>
  <div class="ended-auction-block">
    <div class="ended-auction-block__header d-flex al-c jc-c">
      <p class="ended-auction-block__title h28-bold">
        {{ props.auction.auction_title }}
      </p>
      <DefaultLabel
        :text="'Ended'"
        :status="'ended'"
      />
    </div>
    <p class="h14 ended-auction-block__date t-gray">
      Leasing: {{ startDate }} - {{ endDate }}
    </p>
    <div class="ended-auction-block__auctions">
      <AuctionAccordion 
        :projects="props.auction.projects || []"
        :slot-duration="props.auction.slot_duration"
      >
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
