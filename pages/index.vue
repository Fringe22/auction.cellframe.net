<script setup lang="ts">
import DefaultButton from '~/components/UI/DefaultButton.vue'

</script>

<template>
  <div class="main-page page container">
    <div class="main-page__inner d-flex column al-c t-c jc-с">
      <h1 class="h72-bold">Cellframe <span class="t-accent">Auctions</span></h1>
      <div class="main-page__auction-info d-flex column jc-с al-c">
        <p class="main-page__description h16-light">
          Projects connect to the Cellframe Network by leasing computation slots in quantum-resistant networks for 8-96
          weeks. These slots are allocated through decentralized on-chain auctions, where winning projects bond CELL
          tokens
          for the lease duration.
        </p>
        <div class="main-page__auction-status h60">
          Live now!
        </div>
        <div class="main-page__actions-buttons d-flex jc-sb">
          <DefaultButton
            :theme="'primary'"
            class="main-page__actions-button w-100"
          >
            Apply Project
          </DefaultButton>
          <DefaultButton
            :theme="'primary'"
            class="main-page__actions-button w-100"
          >
            Invest
          </DefaultButton>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.main-page {
  &__auction-info {
    margin-top: 48px;
    max-width: 762px;
  }

  &__auction-status {
    margin-top: 72px;
    margin-bottom: 72px;
    border-radius: 26px;
    padding: 24px 48px;
    background: #1F1F1F;
    box-shadow: $box-shadow;
    max-width: 361px;
    width: 100%;
    border: 1px solid #FFFFFF4C;
  }

  &__actions-buttons {
    max-width: 564px;
    width: 100%;
    gap: 30px;
  }

  &__actions-button {
    @include h16-semi-bold();
    width: 100%;
    box-shadow: $box-shadow
  }

}
</style>
