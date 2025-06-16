<script setup lang="ts">
import NotificationModalWrapper from './NotificationModalWrapper.vue'

const props = defineProps( {
  data: {
    type: Object,
    default: () => ( {
      title: 'Success',
      message: '',
    } ),
  },
} )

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
    <template #title>
      {{ props.data.title }}
    </template>
    <template #body>
      <img
        src="/public/success.svg"
        alt="success-modal-icon"
        class="notification-modal__icon"
      >
    </template>
    <template #footer>
      {{ props.data.message }}
    </template>
  </NotificationModalWrapper>
</template>

<style scoped lang="scss">
.notification-modal__icon {
  width: 88px;
  height: 88px;
}
</style>
