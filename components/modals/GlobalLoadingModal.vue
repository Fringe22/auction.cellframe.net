<script setup lang="ts">
import AppLoader from '~/components/UI/AppLoader.vue'
import NotificationModalWrapper from '~/components/modals/NotificationModalWrapper.vue'
import { confirmAction } from '~/composables/useModal'

const props = defineProps( {
  data: {
    type: Object,
    default: () => ( {} ),
  },
} )

function closeModalByEsc() {
  confirmAction()
}
</script>

<template>
  <NotificationModalWrapper
    :is-close-by-bg="false"
    :is-close-by-esc="true"
    @close-by-esc="closeModalByEsc"
  >
    <template #title>
      {{ props.data.title }}
    </template>
    <template #body>
      <AppLoader />
    </template>
    <template #footer>
      {{ props.data.loadingMessage }}
    </template>
  </NotificationModalWrapper>
</template>

<style scoped lang="scss"></style>
