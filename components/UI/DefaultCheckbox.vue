<script setup lang="ts">
import { CheckboxIndicator, CheckboxRoot } from 'reka-ui'

const emit = defineEmits( [ 'update:model-value' ] )

const handleCheckboxChange = ( value: boolean | 'indeterminate' ) => {
  if ( value === 'indeterminate' ) {
    return
  }
  emit( 'update:model-value', value )
}
</script>

<template>
  <div class="default-checkbox">
    <label class="default-checkbox__inner d-flex al-c">
      <CheckboxRoot
        @update:model-value="handleCheckboxChange"
        class="CheckboxRoot"
      >
        <CheckboxIndicator class="CheckboxIndicator">
          <NuxtIcon name="check" filled />
        </CheckboxIndicator>
      </CheckboxRoot>
      <span class="d-flex h15-rubik">
        <slot name="label" />
      </span>
    </label>
  </div>
</template>

<style scoped lang="scss">
.default-checkbox {
  cursor: pointer;

  &__inner {
    gap: 16px;
  }
}
.CheckboxRoot {
  background-color: $color-bg-main;
  width: 24px;
  height: 24px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid $primary-light-action;
  transition: all 0.3s ease;
}
.CheckboxRoot:hover {
  background-color: $color-bg-quaternary;
}
.CheckboxRoot[data-state='checked'] {
  background-color: $primary-light-action;
}
</style>
