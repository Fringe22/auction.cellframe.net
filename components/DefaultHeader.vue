<script setup lang="ts">
import BorderGradientButton from '~/components/UI/BorderGradientButton.vue'
import DefaultButton from '~/components/UI/DefaultButton.vue'
import DefaultTooltip from '~/components/UI/DefaultTooltip.vue'
import WalletSelect from '~/components/UI/WalletSelect.vue'

import { useActiveToken } from '~/composables/useActiveToken'
import { toggleNoScroll, useModal } from '~/composables/useModal'
import { useWalletStore } from '~/store/useWalletStore'
import { successToast } from '~/utils/toast'

import type { Token } from '~/types/wallet-dashboard'

const walletStore = useWalletStore()

const isShowMobileSideBar = ref( false )

const emit = defineEmits( [ 'connectWallet' ] )

function toggleMobileSideBar() {
  isShowMobileSideBar.value = !isShowMobileSideBar.value
  toggleNoScroll( isShowMobileSideBar.value )
}

function openModal() {
  useModal( { modal: 'check_status' } )
}

function actionWithWallet() {
  if( walletStore.getWalletId ) {
    disconnectWallet()
  } else {
    emit( 'connectWallet' )
  }
}

function disconnectWallet() {
  walletStore.resetData()
  successToast( 'Wallet disconnected' )
}

const currentWalletData = computed( () => {
  return walletStore.currentUserWallet?.walletData[ 0 ]
} )

const balanceInActiveToken = computed( () => {
  return currentWalletData.value?.tokens.find( ( token: Token ) => token.tokenName === useActiveToken() )?.balance || 0
} )

const walletButtonText = computed( () => {
  return walletStore.getWalletId ? 'Disconnect Wallet' : 'Connect Wallet'
} )
</script>

<template>
  <header class="header">
    <div class="header-container header__inner">
      <NuxtLink to="/">
        <img
          src="@/assets/icons/cellframe-logo-icon.svg"
          alt="logo"
          class="header__logo"
        >
      </NuxtLink>
      <div class="header__nav">
        <div
          v-if="walletStore.getWalletId"
          class="header-nav-inner d-flex al-c jc-c h-100"
        >
          <div
            v-if="walletStore.currentUserWallet"
            class="header__balance d-flex al-c jc-с h14-medium"
          >
            <span class="header__balance-value">
              {{ Number(balanceInActiveToken).toFixed(2) }}
            </span>
            ${{ useActiveToken() }}
            <DefaultTooltip>
              <template #trigger>
                <div class="header__balance-icon-wrapper">
                  <NuxtIcon
                    name="info"
                    filled
                    class="header__balance-icon d-flex"
                  />
                </div>
              </template>
              <template #content>
                {{ balanceInActiveToken }}
              </template>
            </DefaultTooltip>
          </div>
          <div class="header__wallet">
            <WalletSelect />
          </div>
        </div>
      </div>
      <div class="header__actions al-c">
        <BorderGradientButton @click="openModal">
          Check status
        </BorderGradientButton>
        <DefaultButton
          size="xs"
          @click="actionWithWallet"
        >
          {{ walletButtonText }}
        </DefaultButton>
      </div>
      <div class="header__actions-buttons--mobile d-flex jc-e">
        <button
          type="button"
          @click="toggleMobileSideBar"
        >
          <NuxtIcon
            :name="isShowMobileSideBar ? 'close-icon' : 'burger'"
            filled
          />
        </button>
      </div>
    </div>
  </header>
  <div
    class="header__mobile-sidebar mobile-sidebar"
    :class="{ 'header__mobile-sidebar--mobile-show': isShowMobileSideBar }"
  >
    <div class="mobile-sidebar__inner">
      <ul class="mobile-sidebar__nav-list d-flex column">
        <li class="mobile-sidebar__nav-item">
          <button
            class="mobile-sidebar__nav-item-button"
            type="button"
            @click="openModal"
          >
            Check status
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped lang="scss">
.header {
  position: relative;
  top: 0;
  z-index: 10;
  color: $white;

  &__logo {
    width: 149px;
    height: 30px;
  }

  &__inner {
    position: relative;
    display: grid;
    grid-template-columns: 1fr 2fr auto;
    align-items: center;
    gap: 16px;
    padding: 16px;

    @include laptopsmall {
      grid-template-columns: 1fr auto;
    }

    @include phone_wide {
      grid-template-columns: 1fr auto;
      gap: 0;
    }
  }

  &__nav {
    @include laptopsmall {
      position: absolute;
      top: 65px;
      left: 0;
      right: 0;
    }

    @include phone_wide {
      display: none;
    }
  }

  &-nav-inner {
    gap: 16px;
  }

  &__balance {
    height: 40px;
    padding: 10px 12px;
    background-color: $light-black;
    border-radius: 8px;
    gap: 4px;
  }

  &__balance-icon {
    width: 16px;
    height: 16px;
  }

  &__nav-list {
    gap: 32px;

    @include phone_wide {
      display: none;
    }
  }

  &__navigation-item {
    display: flex;
    align-items: center;
    gap: 6px;
    transition: all 0.2s;
    height: 100%;

    &:hover {
      color: $primary-light-action;
      cursor: pointer;
    }

    &.router-link-active {
      color: $primary-light-action;
      cursor: default;
      position: relative;

      &:after {
        content: '';
        display: block;
        width: 100%;
        height: 2px;
        background: $primary-light-action;
        position: absolute;
        bottom: 0;
      }
    }
  }

  &__actions {
    gap: 16px;
    display: grid;
    grid-template-columns: 130px auto;

    @include phone_wide {
      display: none;
    }
  }

  &__actions-buttons {
    position: relative;

    &--mobile {
      display: none;

      @include phone_wide {
        display: flex;
        width: 32px;
        height: 32px;
      }
    }
  }

  &__mobile-sidebar {
    position: fixed;
    right: 0;
    transition: all 0.3s ease-in-out;
    top: 0;
    transform: translateX(100%);
    height: 100svh;
    background-color: $black-2;
    width: 100%;
    padding: 16px 16px 32px 16px;
    visibility: hidden;
    display: none;

    @include laptopsmall {
      display: block;
      visibility: visible;
    }

    @include phone_wide {
      top: 0;
      height: 100svh;
    }

    &--mobile-show {
      transform: translateX(0);
    }
  }
}

.mobile-sidebar {
  z-index: 2;

  &__inner {
    display: grid;
    grid-template-rows: auto auto 1fr;
    height: 100%;
  }

  &__title {
    margin-bottom: 8px;
  }

  &__nav-list {
    width: 100%;
    padding-top: 56px;
  }

  &__nav-item {
    padding: 16px;
    justify-content: space-between;
  }

  &__nav-item-button {
    @include h20-semi-bold;
    font-weight: 500;
  }

  &__link {
    width: 100%;
    height: 100%;

    &.router-link-active {
      color: $primary-light-action;
    }
  }

  &__nav-item-icon {
    width: 24px;
  }
}
</style>
