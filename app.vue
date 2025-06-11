<script setup lang="ts">
import DefaultHeader from './components/DefaultHeader.vue'
import { useCloseModal, useModal } from './composables/useModal'

const { isShowModal, activeTab, data } = useModal( { modal: '' } )

const modals = {
  check_status: defineAsyncComponent( () => import( '@/components/modals/CheckStatusModal.vue' ) ),
  success: defineAsyncComponent( () => import( '@/components/modals/SuccessModal.vue' ) ),
  error: defineAsyncComponent( () => import( '@/components/modals/ErrorModal.vue' ) ),
  select_wallet: defineAsyncComponent( () => import( '@/components/modals/SelectWalletModal.vue' ) ),
  bid: defineAsyncComponent( () => import( '@/components/modals/BidModal.vue' ) )
}

const closeModal = ( key: string ) => {
  useCloseModal( key )
}
</script>

<template>
  <div class="app">
    <NuxtLoadingIndicator
      :color="'#B3A3FF'"
      :height="3"
    />
    <NuxtLayout>
      <div class="bg" />
      <DefaultHeader />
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
