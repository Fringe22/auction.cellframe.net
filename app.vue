<script setup lang="ts">
import DefaultHeader from '~/components/DefaultHeader.vue'

import { useDashboardConnection } from '~/composables/useDashboardConnection'
import { useCloseModal, useModal } from '~/composables/useModal'

import { useWallets } from '~/composables/useWallets'
import { RequestStatus } from '~/const/requestStatus'
import { useWalletStore } from '~/store/useWalletStore'
import { errorToast } from '~/utils/toast'

import type { WalletDashboardConnect, WalletWithData } from '~/types/wallet-dashboard'

const { isShowModal, activeTab, data } = useModal( { modal: '' } )
const { isConnecting, connect, cancel } = useDashboardConnection()
const { fetchWalletsWithData } = useWallets()
const walletStore = useWalletStore()

const modals = {
  check_status: defineAsyncComponent( () => import( '@/components/modals/CheckStatusModal.vue' ) ),
  success: defineAsyncComponent( () => import( '@/components/modals/SuccessModal.vue' ) ),
  error: defineAsyncComponent( () => import( '@/components/modals/ErrorModal.vue' ) ),
  select_wallet: defineAsyncComponent( () => import( '@/components/modals/SelectWalletModal.vue' ) ),
  bid: defineAsyncComponent( () => import( '@/components/modals/BidModal.vue' ) ),
  loading: defineAsyncComponent( () => import( '@/components/modals/GlobalLoadingModal.vue' ) ),
}

const closeModal = ( key: string ) => {
  useCloseModal( key )
}

async function connectWalletDashboard() {
  const CONNECT_TIMEOUT = 60000
  try {
    useModal( {
      modal: 'loading',
      data: {
        title: 'Connecting to Cellframe Wallet',
        loadingMessage: 'Please proceed to the Cellframe Wallet and confirm the connection',
        callback: cancelWalletConnection,
      },
    } )
    const wallet: WalletDashboardConnect = await connect( CONNECT_TIMEOUT )
    if ( wallet.status === RequestStatus.OK ) {
      walletStore.setWalletId( wallet.data.id )
      await fetchWallets()
      successToast( 'Wallet connected successfully' )
    } else if ( wallet.status === RequestStatus.ERROR ) {
      useModal( {
        modal: 'error',
        data: {
          title: 'Connection error',
          message: wallet.errorMsg || 'Failed to connect to the wallet',
        },
      } )
    }
  } catch ( error: unknown ) {
    if ( error instanceof Error && error.name !== 'CanceledError' ) {
      errorToast( 'Connection error' )

      setTimeout( () => {
        useCloseModal( 'loading' )
      }, 500 )
    }
  }
}

function cancelWalletConnection() {
  cancel( 'Connection canceled by user' )
  useCloseModal( 'loading' )
}

async function fetchWallets() {
  try {
    const walletsWithData = await fetchWalletsWithData( walletStore.getWalletId || '' )
    walletStore.setUserWallets( walletsWithData as unknown as WalletWithData[] )
    if ( walletsWithData.length ) {
      useModal( { modal: 'select_wallet' } )
    }
  } catch ( error ) {
    console.error( error )
    walletStore.setUserWallets( [] )
  }
}

onMounted( () => {
  if ( walletStore.getWalletId ) {
    fetchWallets()
  }
} )

onUnmounted( () => {
  if ( isConnecting.value ) {
    cancel( 'Component unmounted' )
  }
} )
</script>

<template>
  <div class="app">
    <NuxtLoadingIndicator
      :color="'#B3A3FF'"
      :height="3"
    />
    <NuxtLayout>
      <div
        :class="{ 'bg--light': walletStore.getWalletId }"
        class="bg"
      />
      <DefaultHeader @connect-wallet="connectWalletDashboard" />
      <Teleport to="body">
        <transition
          name="modal"
          tag="div"
        >
          <component
            :is="modals[activeTab as keyof typeof modals]"
            :key="activeTab"
            :show="isShowModal"
            :data="data"
            @close="closeModal(activeTab)"
          />
        </transition>
      </Teleport>
      <main class="main">
        <NuxtPage />
      </main>
      <DefaultFooter />
    </NuxtLayout>
  </div>
</template>

<style scoped lang="scss">
.app {
  display: grid;
  grid-template-rows: 72px 1fr auto;
  min-height: 100svh;
  position: relative;

  @include phone_wide {
    grid-template-rows: 80px 1fr auto;
  }
}
</style>
