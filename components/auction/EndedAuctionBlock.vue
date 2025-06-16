<script setup lang="ts">
import AuctionAccordion from '~/components/auction/AuctionAccordion.vue'
import DefaultButton from '~/components/UI/DefaultButton.vue'
import DefaultLabel from '~/components/UI/DefaultLabel.vue'
import type { Project } from '~/types/project'

const props = defineProps( {
  projects: {
    type: Array as PropType<Project[]>,
    default: () => [],
  },
} )
</script>

<template>
  <div class="active-auction-block">
    <div class="active-auction-block__header d-flex al-c jc-c">
      <p class="active-auction-block__title h28-bold">
        Auction 01
      </p>
      <DefaultLabel
        :text="'Ended'"
        :status="'ended'"
      />
    </div>
    <p class="h14 active-auction-block__date t-gray">
      Leasing: May 25, 2025 - August 1, 2026
    </p>
    <div class="active-auction-block__auctions">
      <AuctionAccordion :projects="props.projects">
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
    <div class="active-auction-block__show-more-button-block">
      <DefaultButton
        :color="'secondary'"
        :theme="'primary'"
        :size="'l'"
        class="active-auction-block__show-more-button"
      >
        Show more
      </DefaultButton>
    </div>
  </div>
</template>

<style scoped lang="scss">
.active-auction-block {
  &__header {
    gap: 32px;
  }

  &__date {
    margin-top: 16px;
  }

  &__auctions {
    margin-top: 24px;
  }

  &__show-more-button-block {
    max-width: 267px;
    width: 100%;
    margin: 64px auto 0;
  }

  &__show-more-button {
    width: 100%;
    box-shadow: $box-shadow;
  }
}
</style>
