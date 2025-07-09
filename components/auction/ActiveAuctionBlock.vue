<script setup lang="ts">
import AuctionAccordion from '~/components/auction/AuctionAccordion.vue'
import DefaultButton from '~/components/UI/DefaultButton.vue'
import { useModal } from '~/composables/useModal'
import { useAuctionStore } from '~/store/useAuctionStore'

import type { ProjectIntoAuction } from '~/types/project'

const props = defineProps( {
  projects: {
    type: Array as PropType<ProjectIntoAuction[]>,
    default: () => [],
  },
  slotDuration: {
    type: Number,
    default: 0,
  },
} )

const auctionStore = useAuctionStore()

function openModal( project: ProjectIntoAuction ) {
  useModal( { 
    modal: 'bid',
    data: { project }
  } )
}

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
  return formatDate( auctionStore.activeAuction?.start_time || '' )
} )

const endDate = computed( () => {
  return formatDate( auctionStore.activeAuction?.end_time_formal || '' )
} )
</script>

<template>
  <div class="active-auction-block">
    <div class="active-auction-block__header">
      <p class="active-auction-block__title h42-bold">
        Active
        <span class="t-accent">
          Auction
        </span>
      </p>
      <p class="h16-light active-auction-block__date">
        Leasing: {{ startDate }} - {{ endDate }}
      </p>
    </div>
    <div class="active-auction-block__auctions">
      <AuctionAccordion 
        :projects="props.projects"
        :slot-duration="props.slotDuration"
      >
        <template #action="{ project }">
          <ClientOnly>
            <DefaultButton
              class="active-auction-block__bid-button"
              size="xs"
              @click.stop="openModal(project)"
            >
              + Bid
            </DefaultButton>
          </ClientOnly>
        </template>
      </AuctionAccordion>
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

  &__bid-button {
    font-weight: 600;
  }
}
</style>
