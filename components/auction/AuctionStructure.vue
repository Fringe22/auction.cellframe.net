<script setup lang="ts"></script>

<template>
  <div class="auction-structure d-flex column">
    <div class="auction-structure__rule d-flex jc-sb w-100">
      <div class="auction-structure__rule-description d-flex column">
        <p class="h20-semi-bold t-s">
          Auctions timetable
        </p>
        <p class="h14 t-gray t-s">
          Each auction lasts one week and assigns a slot duration of 96 weeks, divided into eight 12-week lease periods.
        </p>
      </div>
      <div class="auction-structure__rule-img">
        <img
          src="/structure1.png"
          alt="structure"
        >
      </div>
    </div>
    <div class="auction-structure__rule d-flex jc-sb w-100">
      <div class="auction-structure__rule-description d-flex column">
        <p class="h20-semi-bold t-s">
          Auction ending period
        </p>
        <p class="h14 t-gray t-s">
          The auction’s ending period starts about one day and 21 hours after the auction begins and lasts until the end
          of the one-week bidding period. The auction’s end point is randomly chosen by the Verifiable Random Function
          (VRF) at the close of the bidding period.
        </p>
      </div>
      <div class="auction-structure__rule-img">
        <img
          src="/structure2.png"
          alt="structure"
        >
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.auction-structure {
  gap: 64px;

  &__rule {
    @include phone_wide {
      flex-direction: column;
      gap: 24px;
    }
  }

  &__rule-description {
    width: 24%;
    gap: 10px;

    @include phone_wide {
      width: 100%;
    }
  }

  &__rule-img {
    width: 50%;

    @include phone_wide {
      width: 100%;
    }

    img {
      object-fit: contain;
    }
  }
}
</style>
