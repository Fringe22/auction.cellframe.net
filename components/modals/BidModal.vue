<script setup lang="ts">
import { SliderRange, SliderRoot, SliderThumb, SliderTrack } from 'reka-ui'
import DefaultButton from '~/components/UI/DefaultButton.vue'
import DefaultInput from '~/components/UI/DefaultInput.vue'

import { useActiveToken } from '~/composables/useActiveToken'
import { useModal } from '~/composables/useModal'
import { useAuctionStore } from '~/store/useAuctionStore'
import { useWalletStore } from '~/store/useWalletStore'

import type { Token } from '~/types/wallet-dashboard'

const walletStore = useWalletStore()
const auctionStore = useAuctionStore()

const props = defineProps( {
  show: Boolean,
  data: {
    type: Object,
    default: () => ( {
      title: 'Bid to',
      message: '',
    } ),
  },
} )

const emit = defineEmits( [ 'close' ] )

function closeModal() {
  emit( 'close' )
}

const MIN_BID_AMOUNT = 1
const MAX_BID_AMOUNT = computed( () => auctionStore.activeAuction?.slot_duration )

const modal = ref<HTMLDivElement | null>( null )

const bidAmount = ref( '' )

const sliderValue = ref( [ MAX_BID_AMOUNT.value || 0 ] )

const isLoading = ref( false )

async function lockFunds() {
  isLoading.value = true
  try {
    await new Promise( resolve => setTimeout( resolve, 2000 ) )
    useModal( {
      modal: 'success',
      data: {
        title: 'Thanks for your support',
        message:
          'You will receive an airdrop of the project’s tokens if your bid is successful. If your bid does not win, the full amount you locked will be promptly returned to your wallet.',
      },
    } )
  } catch ( error ) {
    console.error( 'error lockFunds:', error )
  } finally {
    isLoading.value = false
  }
}

const isDisabled = computed( () => {
  const amount = Number( bidAmount.value )
  return !amount || amount < MIN_BID_AMOUNT || amount > balanceInActiveToken.value || isLoading.value
} )

const currentWalletData = computed( () => {
  return walletStore.currentUserWallet?.walletData[ 0 ]
} )

const balanceInActiveToken = computed( () => {
  const balance = currentWalletData.value?.tokens.find( ( token: Token ) => token.tokenName === useActiveToken() )?.balance
  return Number( balance ) || 0
} )

nextTick( () => {
  setTimeout( () => {
    modal.value?.focus()
  }, 500 )
} )
</script>

<template>
  <Transition name="bid-modal">
    <div
      v-if="props.show"
      ref="modal"
      class="bid-modal"
      tabindex="0"
      @keyup.esc="closeModal"
    >
      <div
        class="bid-modal__overlay"
        @click="closeModal"
      />

      <div class="bid-modal__container">
        <div class="bid-modal__body">
          <div class="bid-modal__header">
            <p class="bid-modal__title h16">
              Bid to {{ props.data.project.project_name }}
            </p>
            <button
              class="bid-modal__close-btn"
              aria-label="Close modal"
              @click="closeModal"
            >
              <NuxtIcon
                name="close-button"
                class="bid-modal__close-icon"
              />
            </button>
          </div>

          <div class="bid-modal__content d-flex column">
            <div class="bid-modal__text h14 t-gray">
              By locking your funds in this smart contract, you participate in the auction. If your bid wins, you'll
              receive the project's airdrop tokens. If your bid doesn't win, your entire locked amount will be
              automatically returned to your wallet.
            </div>
            <DefaultInput
              id="bid-amount"
              v-model="bidAmount"
              type="number"
              :label="`Bid amount in $${useActiveToken()}`"
              theme="dark"
              :disabled="isDisabled"
              class="bid-modal__input"
            />
            <div class="h14 t-gray">
              Your balance: {{ balanceInActiveToken }} {{ useActiveToken() }}
            </div>
            <div class="bid-modal__slider">
              <p class="bid-modal__range-value d-flex al-c h14">
                Range:
                <span class="t-accent">
                  {{ sliderValue[0] }}
                </span>
              </p>
              <SliderRoot
                v-model="sliderValue"
                class="SliderRoot"
                :max="MAX_BID_AMOUNT"
                :min="MIN_BID_AMOUNT"
                :step="1"
                thumb-alignment="contain"
              >
                <SliderTrack class="SliderTrack">
                  <SliderRange class="SliderRange" />
                </SliderTrack>
                <SliderThumb
                  class="SliderThumb"
                  aria-label="Volume"
                />
              </SliderRoot>
              <div class="slider-labels">
                <span class="slider-label-min h14 t-gray">
                  {{ MIN_BID_AMOUNT }}
                </span>
                <span class="slider-label-max h14 t-gray">
                  {{ MAX_BID_AMOUNT }}
                </span>
              </div>
            </div>
            <DefaultButton
              style="color: #fff"
              size="l"
              theme="primary"
              :is-disabled="isDisabled"
              :is-loading="isLoading"
              @click="lockFunds"
            >
              Lock funds
            </DefaultButton>
            <div class="bid-modal__text h14 t-gray">
              By locking your funds in this smart contract, you will receive
              <span class="t-accent">
                an airdrop of the project’s tokens
              </span>
              if your bid is successful. If your bid does not win, the full amount you locked will be promptly returned
              to your wallet.
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
.bid-modal {
  backdrop-filter: blur(10px);
  position: fixed;
  z-index: 1000;
  bottom: 0;
  left: 0;
  right: 0;
  top: 0;
  transition: 0.2s;

  &__overlay {
    background: #b3a3ff3d;
    bottom: 0;
    left: 0;
    right: 0;
    top: 0;
    position: absolute;
  }

  &__container {
    position: fixed;
    inset: 0;
    width: fit-content;
    height: fit-content;
    margin: auto;
    opacity: 1;
  }

  &__body {
    position: relative;
    background: $light-block;
    border-radius: 16px;
    width: 764px;
    padding: 0;

    @include phone_wide {
      width: 100%;
    }
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 9px 24px;
    border-bottom: 1px solid $light-black;

    @include phone_wide {
      padding: 9px 24px;
    }
  }

  &__title {
    color: $white;
    margin: 0;

    @include phone_wide {
    }
  }

  &__close-btn {
    background: none;
    border: none;
    cursor: pointer;
    padding: 8px;
    border-radius: 8px;
    transition: background-color 0.2s;

    &:hover {
      background-color: $light-black;
    }
  }

  &__close-icon {
    color: $white;

    &:hover {
      color: $accent-secondary;
    }
  }

  &__content {
    padding: 24px;
    gap: 24px;
    max-height: 550px;
    overflow-y: auto;

    @include phone_wide {
      padding: 24px 16px;
    }
  }

  &__body-content {
    margin-top: 24px;
    background-color: $light-black;
    border-radius: 8px;
    padding: 16px;
    gap: 8px;
  }

  &__input {
    margin-bottom: 8px;
  }

  &__range-value {
    gap: 8px;
  }
}

.SliderRoot {
  position: relative;
  display: flex;
  align-items: center;
  user-select: none;
  touch-action: none;
  width: 100%;
  height: 20px;
  cursor: pointer;
}

.SliderTrack {
  background-color: $gray-7;
  position: relative;
  flex-grow: 1;
  border-radius: 9999px;
  height: 6px;
}

.SliderRange {
  position: absolute;
  background-color: $primary-light-action;
  border-radius: 9999px;
  height: 100%;
}

.SliderThumb {
  display: block;
  width: 16px;
  height: 16px;
  background-color: $primary-light-action;
  border-radius: 10px;
}
.SliderThumb:hover {
  background-color: $primary-light-action;
}
.SliderThumb:focus {
  outline: none;
}

.slider-labels {
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-top: 4px;
  padding: 0 4px;
}

.slider-label-min,
.slider-label-max {
  font-size: 14px;
  color: $gray-7;
}
</style>
