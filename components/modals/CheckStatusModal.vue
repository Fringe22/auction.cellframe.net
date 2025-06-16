<script setup>
const props = defineProps( {
  show: Boolean,
} )

const isShowResults = ref( false )

const emit = defineEmits( [ 'close', 'search' ] )

const searchQuery = ref( '' )

const searchInputRef = ref( null )

function closeModal() {
  emit( 'close' )
}

function handleSearch() {
  if ( searchQuery.value.trim() ) {
    emit( 'search', searchQuery.value.trim() )
    isShowResults.value = true
  }
}

function handleKeyPress( event ) {
  if ( event.key === 'Enter' ) {
    handleSearch()
  }
}

onMounted( () => {
  nextTick( () => {
    searchInputRef.value?.focus()
  } )
} )

const modal = ref( null )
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
            <p class="check-status-modal__title h16">
              Check project status
            </p>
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

          <div class="check-status-modal__content">
            <div class="check-status-modal__search-form">
              <input
                ref="searchInputRef"
                v-model="searchQuery"
                type="text"
                placeholder="Inter search item"
                class="check-status-modal__search-input"
                @keypress="handleKeyPress"
              >
              <button
                class="check-status-modal__search-btn h14"
                @click="handleSearch"
              >
                <span class="check-status-modal__search-text">
                  Search
                </span>
                <NuxtIcon
                  name="search"
                  filled
                  class="check-status-modal__search-icon"
                />
              </button>
            </div>

            <div
              v-if="isShowResults"
              class="check-status-modal__body-content"
            >
              <div class="check-status-modal__result d-flex column">
                <div class="check-status-modal__result-item d-flex al-c jc-sb">
                  <div class="check-status-modal__result-item-title h14-medium">
                    Project ID
                  </div>
                  <div class="check-status-modal__result-item-value h14 t-gray">
                    123456789012334
                  </div>
                </div>
                <div class="check-status-modal__result-item d-flex al-c jc-sb">
                  <div class="check-status-modal__result-item-title h14-medium">
                    Auction ID
                  </div>
                  <div class="check-status-modal__result-item-value h14 t-gray">
                    12001
                  </div>
                </div>
                <div class="check-status-modal__result-item d-flex al-c jc-sb">
                  <div class="check-status-modal__result-item-title h14-medium">
                    Name
                  </div>
                  <div class="check-status-modal__result-item-value h14 t-gray">
                    KelVPN0x0DAc84a18e5063213cfc4400de2aA0ba6D1EBf73
                  </div>
                </div>
                <div class="check-status-modal__result-item d-flex al-c jc-sb">
                  <div class="check-status-modal__result-item-title h14-medium">
                    Status
                  </div>
                  <div class="check-status-modal__result-item-value h14 t-green">
                    Passed
                  </div>
                </div>
              </div>
              <slot />
            </div>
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
      width: 100%;
    }
  }

  &__body {
    position: relative;
    background: $color-bg-quaternary;
    border-radius: 16px;
    width: 764px;
    padding: 0;

    @include phone_wide {
      width: 100%;
    }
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

    @include phone_wide {
      padding: 24px 16px;
    }
  }

  &__search-form {
    border-radius: 8px;
    background-color: $black-2;
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 0 8px;
  }

  &__search-input {
    flex: 1;
    padding: 22px 16px;
    border-radius: 8px;
    color: $white;
    transition: all 0.2s;

    &::placeholder {
      color: rgba(255, 255, 255, 0.6);
    }

    &:focus {
      outline: none;
      border-color: $accent-secondary;
    }

    @include phone_wide {
      padding: 14px 16px;
      font-size: 14px;
    }
  }

  &__search-btn {
    background: $light-black;
    border: none;
    border-radius: 12px;
    padding: 13px 20px;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;

    &:hover {
      background: $light-black-hover;
    }

    &:active {
      transform: translateY(0);
    }

    @include phone_wide {
      padding: 7px 20px;
      justify-content: center;
    }
  }

  &__search-text {
    @include phone_wide {
      display: none;
    }
  }

  &__search-icon {
    font-size: 16px;

    @include phone_wide {
      font-size: 18px;
    }
  }

  &__body-content {
    margin-top: 24px;
    background-color: $light-black;
    border-radius: 8px;
    padding: 16px;
    gap: 8px;
  }

  &__result-item {
    word-break: break-all;
    gap: 8px;
  }

  &__result-item-title {
    flex-shrink: 0;
  }

  &__result-item-value {
    @include phone_wide {
      line-height: 17px;
    }
  }
}
</style>
