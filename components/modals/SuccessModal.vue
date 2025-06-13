<script setup lang="ts">
import NotificationModalWrapper from './NotificationModalWrapper.vue'

const emit = defineEmits( [ 'close' ] )

function closeModal() {
  emit( 'close' )
}
</script>

<template>
  <NotificationModalWrapper
    @close="closeModal"
    @close-by-esc="closeModal"
  >
    <template #title> Project Under Approval Process </template>
    <template #body>
      <img
        src="/public/success.svg"
        alt="success-modal-icon"
        class="notification-modal__icon"
      >
    </template>
    <template #footer>
      You will receive approximately 100 airdrop tokens if your bid is successful. If your bid does not win, the full
      amount you locked will be promptly returned to your wallet.
    </template>
  </NotificationModalWrapper>
</template>

<style scoped lang="scss">
.notification-modal__icon {
  width: 88px;
  height: 88px;
}
</style>
