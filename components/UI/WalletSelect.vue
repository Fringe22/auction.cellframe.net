<script setup lang="ts">
import {
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectItemText,
  SelectPortal,
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectViewport
} from 'reka-ui'
import DefaultCopyButton from '~/components/UI/DefaultCopyButton.vue'
import DefaultTooltip from '~/components/UI/DefaultTooltip.vue'

import { useWalletStore } from '~/store/useWalletStore'
import type { WalletData, WalletWithData } from '~/types/wallet-dashboard'

const walletStore = useWalletStore()

const wallet = ref()

const flattenedWallets = computed( () => {
  const result: Array<{
    walletName: string
    network: string
    address: string
    fullName: string
    originalWallet: WalletWithData
    networkData: WalletData
  }> = []

  walletStore.userWallets.forEach( walletItem => {
    walletItem.walletData.forEach( networkData => {
      result.push( {
        walletName: walletItem.name,
        network: networkData.network,
        address: networkData.address,
        fullName: `${ networkData.network }  —  ${ walletItem.name }`,
        originalWallet: walletItem,
        networkData
      } )
    } )
  } )

  return result
} )

const shortAddress = computed( () => {
  if( !wallet.value?.address ) {
    return ''
  }
  return `${ wallet.value.address.slice( 0, 4 ) }...${ wallet.value.address.slice( -4 ) }`
} )

const selectedWalletDisplay = computed( () => {
  if( !wallet.value ) {
    return ''
  }
  return `${ wallet.value.network } — ${ wallet.value.walletName }`
} )

interface Wallet {
  walletName: string
  network: string
  address: string
  fullName: string
  originalWallet: WalletWithData
  networkData: WalletData
}

const handleWalletChange = ( value: Wallet ) => {
  wallet.value = value
  walletStore.setCurrentUserWallet( value.originalWallet )
}

const handleTriggerClick = ( event: Event ) => {
  const target = event.target as HTMLElement
  const copyButton = target.closest( '.copy-button' )

  if( copyButton ) {
    event.preventDefault()
    event.stopPropagation()
    return false
  }
}

const findCurrentWalletInFlattened = () => {
  if( !walletStore.currentUserWallet ) {
    return null
  }

  return flattenedWallets.value.find( item => item.originalWallet === walletStore.currentUserWallet )
}

const initializeWallet = () => {
  const currentWallet = findCurrentWalletInFlattened()
  if( currentWallet ) {
    wallet.value = currentWallet
  }
}

watch(
  () => walletStore.currentUserWallet,
  () => {
    initializeWallet()
  },
  { immediate: true }
)

watch(
  flattenedWallets,
  () => {
    if( walletStore.currentUserWallet && !wallet.value ) {
      initializeWallet()
    }
  },
  { immediate: true }
)
</script>

<template>
  <SelectRoot
    :model-value="wallet"
    @update:model-value="handleWalletChange"
  >
    <SelectTrigger
      class="SelectTrigger"
      @click="handleTriggerClick"
    >
      <div
        v-if="wallet"
        class="selected-wallet d-flex al-c"
      >
        {{ selectedWalletDisplay }}
        <span> | </span>
        <div class="selected-wallet-address d-flex al-c">
          <DefaultTooltip>
            <template #trigger>
              <span>{{ shortAddress }}</span>
            </template>
            <template #content>
              {{ wallet?.address }}
            </template>
          </DefaultTooltip>
          <DefaultCopyButton
            v-if="wallet?.address"
            class="selected-wallet-copy-button"
            :copy-text="wallet.address"
          />
          <NuxtIcon
            name="chevron"
            filled
          />
        </div>
      </div>
      <SelectValue
        v-else
        placeholder="Select a wallet..."
      />
    </SelectTrigger>

    <SelectPortal>
      <SelectContent
        class="SelectContent"
        style="z-index: 20"
        :side-offset="6"
        :position="'popper'"
        :align="'center'"
      >
        <SelectViewport class="SelectViewport">
          <SelectGroup>
            <SelectItem
              v-for="(item, index) in flattenedWallets"
              :key="`${item.walletName}-${item.network}-${index}`"
              class="SelectItem"
              :value="item"
            >
              <SelectItemText>
                <span>{{ item.fullName }}</span>
              </SelectItemText>
            </SelectItem>
          </SelectGroup>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>

<style lang="scss" scoped>
.selected-wallet-address {
  transition: all ease-out 0.2s;
  gap: 4px;

  &:hover {
    cursor: pointer;
    color: $primary-light-action;
    .selected-wallet-copy-button {
      color: $primary-light-action;
    }
  }
}

.selected-wallet-copy-button {
  margin-right: 6px;
}

.SelectTrigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  padding: 8px 15px;
  gap: 5px;
  @include h14;
  background-color: $light-black;
  outline: none;
  transition: all ease-out 0.2s;
}

.SelectTrigger:hover {
  background-color: $color-bg-tertiary;
}

.SelectTrigger[data-placeholder] {
  color: $white;
}

.selected-wallet {
  color: $white;
  gap: 5px;
  @include h14;
}

.SelectContent {
  width: 100%;
  overflow: hidden;
  z-index: 2;
}

.SelectViewport {
  padding: 5px;
  width: 100%;
  margin-top: 6px;
}

.SelectItem {
  @include h14;
  color: $white;
  background-color: $light-black;
  display: flex;
  align-items: center;
  height: 40px;
  padding: 10px 20px;
  position: relative;
  user-select: none;
  width: 100%;

  &:first-child {
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
  }

  &:last-child {
    border-bottom-left-radius: 8px;
    border-bottom-right-radius: 8px;
  }

  &:hover {
    cursor: pointer;
    background-color: $color-bg-tertiary;
  }
}

.SelectItem[data-disabled] {
  color: var(--mauve-8);
  pointer-events: none;
}

.SelectItem[data-highlighted] {
  outline: none;
  background-color: $color-bg-tertiary;
}

.SelectLabel {
  padding: 0 25px;
  font-size: 12px;
  line-height: 25px;
  color: var(--mauve-11);
}
</style>
