<script setup lang="ts">
import DefaultSpinner from './DefaultSpinner.vue'

const props = defineProps( {
  isDisabled: {
    type: Boolean,
    default: false
  },
  isSecondary: {
    type: Boolean,
    default: false
  },
  isLoading: {
    type: Boolean,
    default: false
  },
  loaderSize: {
    type: String,
    default: 's',
    validator: ( value: string ) => [ 's', 'm', 'l' ].includes( value )
  },
  size: {
    type: String,
    default: 'm',
    validator: ( value: string ) => [ 'xs', 's', 'm', 'l' ].includes( value )
  },
  color: {
    type: String,
    default: 'primary',
    validator: ( value: string ) => [ 'secondary', 'primary' ].includes( value )
  },
  theme: {
    type: String,
    default: 'rounded',
    validator: ( value: string ) => [ 'rounded', 'primary' ].includes( value )
  }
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
  border: 1px solid transparent;
  background-origin: border-box;
  background-clip: content-box, border-box;
  overflow: hidden;
  cursor: pointer;
  width: 100%;
  height: 100%;
  background-size:
    100% 100%,
    200% 100%;
  background-position:
    0 0,
    100% 0%;
  background-repeat: no-repeat;
  transition: background-position 350ms ease-out;

  &[disabled] {
    opacity: 0.6;
    cursor: not-allowed;
    background-color: $color-font-secondary;
    background-image: none;

    &:hover {
      background-color: $color-font-secondary;
      background-image: none;
    }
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

      &:before {
        content: '';
        position: absolute;
        top: 0;
        left: -30%;
        width: 0;
        height: 100%;
        border-radius: 5px;
        transition: all 0.3s ease;
        transform: skewX(-45deg);
        z-index: 2;
        background: rgba(255, 255, 255, 0.15);
      }

      &:hover:before {
        width: 100%;
        left: 120%;
      }

      &:hover {
        background-image:
          linear-gradient($primary-light-action, $color-accent-primary),
          linear-gradient(to right, $color-accent-primary, $color-font-main);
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
      font-size: 14px;
      .default-button__content {
        padding: 7px 20px;
      }
    }

    &--s {
      @include h16-semi-bold();
      .default-button__content {
        padding: 14px 24px;
      }
    }

    &--m {
      .default-button__content {
        padding: 8px 24px;
      }
    }

    &--l {
      .default-button__content {
        padding: 23px 24px;
      }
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
    padding: 0 20px;
  }
}
</style>
