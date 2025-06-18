<script setup lang="ts">
const props = defineProps( {
  show: Boolean,
  isCloseByBg: {
    type: Boolean,
    default: true,
  },
  isCloseByEsc: {
    type: Boolean,
    default: false,
  },
} )

const emit = defineEmits( [ 'close', 'closeByEsc' ] )

function closeModal() {
  if ( props.isCloseByBg ) {
    emit( 'close' )
  }
}

function closeModalByEsc() {
  if ( props.isCloseByEsc ) {
    emit( 'closeByEsc' )
  }
}

const modal = ref<HTMLElement | null>( null )

nextTick( () => {
  setTimeout( () => {
    modal.value?.focus()
  }, 500 )
} )
</script>

<template>
  <Transition name="notification-modal">
    <div
      v-if="props.show"
      ref="modal"
      class="notification-modal"
      tabindex="0"
      @keyup.esc="closeModalByEsc"
    >
      <div
        class="notification-modal__overlay"
        @click="closeModal"
      />
      <div class="notification-modal__container">
        <div class="notification-modal__body">
          <div class="notification-modal__body-inner">
            <div class="notification-modal__title h20">
              <slot name="title" />
            </div>
            <div class="notification-modal__inner">
              <slot name="body" />
            </div>
            <div class="notification-modal__footer t-c h14 t-gray">
              <slot name="footer" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
.notification-modal {
  backdrop-filter: blur(10px);
  position: fixed;
  z-index: 1000;
  bottom: 0;
  left: 0;
  right: 0;
  top: 0;
  transition: 0.2s;

  &__overlay {
    opacity: 0.5;
    background: #3f3c54;
    bottom: 0;
    left: 0;
    right: 0;
    top: 0;
    position: absolute;
  }

  &__container {
    position: fixed;
    inset: 0;
    width: fit-content;
    height: fit-content;
    margin: auto;
    opacity: 1;
  }

  &__header {
    position: absolute;
    right: 50px;
    top: 35px;
    font-size: 25px;
    margin-top: 0;
  }

  &__header-close-icon {
    cursor: pointer;
    font-size: 24px;
  }

  &__body {
    position: relative;
    background: $light-block;
    border-radius: 16px;
    flex-direction: column;
    padding: 32px;
    width: 100%;
    max-height: 500px;
  }

  &__body-header-icon {
    position: absolute;
    top: 18px;
    right: 22px;
  }

  &__close-icon {
    font-size: 12px;
    color: $black;

    &:hover {
      cursor: pointer;
      color: $accent-secondary;
    }
  }

  &__body-inner {
    height: 100%;
    width: 100%;
    max-width: 392px;
    flex-direction: column;
    justify-content: center;
    display: flex;
    gap: 64px;

    @include phone_wide {
      margin: auto;
      height: initial;
      padding: 17px 16px;
    }
  }

  &__title {
    text-align: center;
    display: flex;
    align-items: center;
    flex-direction: column;
  }

  &__inner {
    height: 100%;
    width: 100%;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    display: flex;
  }

  &__button {
    margin-top: 50px;
  }

  &__icon {
    width: 88px;
    height: 88px;
  }
}
</style>
