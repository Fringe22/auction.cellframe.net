<script setup lang="ts">
import AuctionAccordion from '~/components/auction/AuctionAccordion.vue'
import DefaultButton from '~/components/UI/DefaultButton.vue'
import { useModal } from '~/composables/useModal'
import { useWalletStore } from '~/store/useWalletStore'

import type { Project } from '~/types/project'

const props = defineProps( {
  projects: {
    type: Array as PropType<Project[]>,
    default: () => [],
  },
} )

const walletStore = useWalletStore()

function openModal() {
  if ( !walletStore.getWalletId ) {
    return
  }

  useModal( { modal: 'bid' } )
}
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
        Leasing: May 25, 2025 - August 1, 2026
      </p>
    </div>
    <div class="active-auction-block__auctions">
      <AuctionAccordion :projects="props.projects">
        <template #action>
          <ClientOnly>
            <DefaultButton
              size="xs"
              :is-disabled="!walletStore.getWalletId"
              @click.stop="openModal"
            >
              +Bid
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
}
</style>
