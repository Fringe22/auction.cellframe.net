<script setup lang="ts">
import NotificationModalWrapper from './NotificationModalWrapper.vue'

const props = defineProps( {
  show: Boolean,
  data: {
    type: Object,
    default: () => ( {
      title: 'Something went wrong',
      message: 'Please check back later or try again.',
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
    :show="props.show"
    :is-close-by-esc="true"
    class="error-modal"
    @close="closeModal"
    @close-by-esc="closeModal"
  >
    <template #title>
      {{ props.data.title }}
    </template>
    <template #body>
      <img
        src="/public/error.svg"
        alt="success-modal-icon"
        class="notification-modal__icon"
      >
    </template>
    <template #footer>
      {{ props.data.message }}
    </template>
  </NotificationModalWrapper>
</template>

<style lang="scss">
.error-modal {
   .notification-modal__container {
    width: 456px;

    @include phone_wide {
      width: 100%;
    }
  }
}
.notification-modal__icon {
  width: 88px;
  height: 88px;
}
</style>
