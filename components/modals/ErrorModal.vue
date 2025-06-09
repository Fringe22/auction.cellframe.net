<script setup lang="ts">
import NotificationModalWrapper from './NotificationModalWrapper.vue'
</script>

<template>
  <NotificationModalWrapper>
    <template #title>
      Something went wrong
    </template>
    <template #body>
      <img
        src="/public/error.svg"
        alt="success-modal-icon"
        class="notification-modal__icon"
      >
    </template>
    <template #footer>
      Please check back later or try again.
    </template>
  </NotificationModalWrapper>
</template>

<style scoped lang="scss">
.notification-modal__icon {
  width: 88px;
  height: 88px;
}
</style>
