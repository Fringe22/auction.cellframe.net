<script setup lang="ts">
import { TooltipArrow, TooltipContent, TooltipPortal, TooltipProvider, TooltipRoot, TooltipTrigger } from 'reka-ui'
import { copyToast } from '~/utils/toast'

interface WalletItemProps {
  walletName: string
  address: string
  balance: number | string
  currency?: string
}

const props = withDefaults( defineProps<WalletItemProps>(), {
  currency: 'CELL',
} )

const emit = defineEmits( [ 'click' ] )

const isCopying = ref( false )

const shortenedAddress = computed( () => {
  if ( !props.address ) {
    return ''
  }
  if ( props.address.length <= 8 ) {
    return props.address
  }
  return `${ props.address.slice( 0, 4 ) }...${ props.address.slice( -4 ) }`
} )

const fullAddress = computed( () => props.address )

const formattedBalance = computed( () => {
  return `${ props.balance } ${ props.currency }`
} )

const copyToClipboard = async () => {
  if ( !props.address || isCopying.value ) {
    return
  }

  try {
    isCopying.value = true
    await navigator.clipboard.writeText( props.address )
    copyToast( 'Copied to clipboard', {
      timeout: 1200,
    } )
  } catch ( error ) {
    console.error( 'Error copying to clipboard:', error )
  } finally {
    isCopying.value = false
  }
}
</script>

<template>
  <div
    class="wallet-item"
    @click="emit('click')"
  >
    <div class="wallet-name d-flex column al-start">
      <span class="h16-semi-bold">
        {{ walletName }}
      </span>
      <TooltipProvider :delay-duration="100">
        <TooltipRoot>
          <TooltipTrigger as-child>
            <button
              class="wallet-address h16-light t-gray"
              :disabled="isCopying"
              @click.stop.prevent="copyToClipboard"
            >
              {{ shortenedAddress }}
            </button>
          </TooltipTrigger>
          <TooltipPortal>
            <TooltipContent
              side="top"
              class="tooltip-content"
              style="z-index: 9999"
            >
              {{ fullAddress }}
              <TooltipArrow />
            </TooltipContent>
          </TooltipPortal>
        </TooltipRoot>
      </TooltipProvider>
    </div>
    <div class="wallet-balance">
      {{ formattedBalance }}
    </div>
  </div>
</template>

<style lang="scss">
.wallet-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: $light-black;
  border-radius: 12px;
  transition: all 0.2s ease;
  cursor: pointer;

  &:hover {
    background: $color-bg-tertiary;
  }
}

.wallet-name {
  flex: 1;
}

.wallet-address {
  cursor: pointer;
  transition: all 0.2s ease;
}

.wallet-address:hover {
  color: $primary-light-action;
}

.wallet-address:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.wallet-balance {
  text-align: right;
  white-space: nowrap;
}

.tooltip-content {
  background: #1a1a1a;
  padding: 8px 12px;
  border-radius: 6px;
  box-shadow:
    0 4px 12px rgba(0, 0, 0, 0.4),
    0 0 0 1px rgba(255, 255, 255, 0.1);
  max-width: 320px;
  word-break: break-all;
  text-align: center;
}

.tooltip-content[data-side='top'] {
  animation-name: slideUp;
}

.tooltip-content[data-side='bottom'] {
  animation-name: slideDown;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
