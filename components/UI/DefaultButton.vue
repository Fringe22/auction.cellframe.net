<script setup lang="ts">
import DefaultSpinner from './DefaultSpinner.vue'

const props = defineProps( {
  isDisabled: {
    type: Boolean,
    default: false,
  },
  isSecondary: {
    type: Boolean,
    default: false,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  loaderSize: {
    type: String,
    default: 's',
    validator: ( value: string ) => [ 's', 'm', 'l' ].includes( value ),
  },
  size: {
    type: String,
    default: 'm',
    validator: ( value: string ) => [ 'xs', 's', 'm', 'l' ].includes( value ),
  },
  color: {
    type: String,
    default: 'primary',
    validator: ( value: string ) => [ 'secondary', 'primary' ].includes( value ),
  },
  theme: {
    type: String,
    default: 'rounded',
    validator: ( value: string ) => [ 'rounded', 'primary' ].includes( value ),
  },
} )

const emit = defineEmits( [ 'click' ] )
</script>

<template>
  <button
    type="button"
    tabindex="0"
    class="default-button d-flex al-c jc-c h16"
    :class="[
      `default-button__color--${props.color}`,
      `default-button__theme--${props.theme}`,
      `default-button__size--${props.size}`,
    ]"
    :disabled="props.isDisabled"
    @click="emit('click', $event)"
  >
    <span class="default-button__content d-flex al-c jc-c">
      <slot v-if="!props.isLoading" />
      <DefaultSpinner
        v-else
        :size="props.loaderSize"
      />
    </span>
  </button>
</template>

<style scoped lang="scss">
.default-button {
  @include h14();
  position: relative;
  overflow: hidden;
  background-color: $light-black;
  color: $white;
  transition: all 0.3s ease;
  border: 1px solid transparent;
  background-origin: border-box;
  cursor: pointer;
  width: 100%;

  &:hover {
    background-color: $color-bg-tertiary;
  }

  @include phone_wide {
    padding: 8px 10px;
  }

  &[disabled] {
    opacity: 0.6;
    cursor: not-allowed;
    background-color: $gray-4;
  }

  &__color {
    &--secondary {
      background-color: $black-2;
      color: $white;
      border-radius: 16px;
      border: 1px solid #ffffffcc;
    }

    &--primary {
      position: relative;
      color: $color-bg-main;
      background-image:
        linear-gradient($primary-light-action, $color-accent-primary),
        linear-gradient(to left, $color-accent-primary, $color-font-main);
      box-shadow: 0 0 6px 0 $color-accent-secondary;

      &:before {
        content: '';
        position: absolute;
        top: 0;
        left: -30%;
        width: 0;
        height: 100%;
        border-radius: 5px;
        transition: all 250ms ease-out;
        transform: skewX(-45deg);
        z-index: 0;
        border-image-source: linear-gradient(270deg, $color-font-main 0%, rgba(255, 255, 255, 0) 100%);
        background-image:
          linear-gradient($color-accent-tertiary, $color-accent-tertiary),
          linear-gradient(to right, $color-accent-tertiary, $color-font-main);
      }

      &:hover:before {
        width: 200%;
        left: -30%;
      }
    }

    &--error {
      background-color: $red;

      &:hover {
        background-color: $red-active;
      }
    }
  }

  &__size {
    &--xs {
      padding: 7px 20px;
      font-size: 14px;
    }

    &--s {
      padding: 14px 24px;
    }

    &--m {
      padding: 8px 24px;
    }

    &--l {
      padding: 23px 24px;
      @include h16-semi-bold();
    }
  }

  &__theme {
    &--rounded {
      border-radius: 400px;
    }

    &--primary {
      border-radius: 16px;
    }
  }

  &__content {
    position: relative;
  }
}
</style>
