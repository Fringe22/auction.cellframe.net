<script setup>
import WalletItem from '~/components/UI/WalletItem.vue'

const props = defineProps( {
  show: Boolean
} )

const emit = defineEmits( [ 'close' ] )

function closeModal() {
  emit( 'close' )
}

const modal = ref( null )

nextTick( () => {
  setTimeout( () => {
    modal.value.focus()
  }, 500 )
} )
</script>

<template>
  <Transition name="check-status-modal">
    <div
      v-if="props.show"
      ref="modal"
      class="check-status-modal"
      tabindex="0"
      @keyup.esc="closeModal"
    >
      <div
        class="check-status-modal__overlay"
        @click="closeModal"
      />

      <div class="check-status-modal__container">
        <div class="check-status-modal__body">
          <div class="check-status-modal__header">
            <p class="check-status-modal__title h16">Select wallet</p>
            <button
              class="check-status-modal__close-btn"
              aria-label="Close modal"
              @click="closeModal"
            >
              <NuxtIcon
                name="close-button"
                class="check-status-modal__close-icon"
              />
            </button>
          </div>

          <div class="check-status-modal__content d-flex column">
            <WalletItem
              v-for="(wallet, index) in 14"
              :key="index"
              wallet-name="Wallet name first"
              address="Rj7JKxMNO9qRKVfGHI2PQRSTUVWXYZabcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXJu4"
              :balance="10221.56"
              currency="CELL"
            />
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
.check-status-modal {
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

    @include phone_wide {
      padding: 0;
    }
  }

  &__body {
    position: relative;
    background: $color-bg-quaternary;
    border-radius: 16px;
    width: 456px;
    padding: 0;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 9px 24px;
    border-bottom: 1px solid $light-black;

    @include phone_wide {
      padding: 9px 24px;
    }
  }

  &__title {
    color: $white;
    margin: 0;

    @include phone_wide {
    }
  }

  &__close-btn {
    background: none;
    border: none;
    cursor: pointer;
    padding: 8px;
    border-radius: 8px;
    transition: background-color 0.2s;

    &:hover {
      background-color: $light-black;
    }
  }

  &__close-icon {
    color: $white;

    &:hover {
      color: $accent-secondary;
    }
  }

  &__content {
    padding: 24px;
    gap: 8px;
    max-height: 500px;
    overflow-y: auto;

    @include phone_wide {
      padding: 24px 16px;
    }
  }

  &__body-content {
    margin-top: 24px;
    background-color: $light-black;
    border-radius: 8px;
    padding: 16px;
    gap: 8px;
  }
}
</style>
