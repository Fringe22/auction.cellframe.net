<script setup lang="ts">
interface LabelProps {
  text: string
  status: string
}

defineProps<LabelProps>()

</script>

<template>
  <div
    class="default-label d-flex al-c jc-с"
    :class="[
      `default-label--${ status }`
    ]"
  >
    <span class="default-label__text h14">{{ text }}</span>
  </div>
</template>

<style scoped lang="scss">
.default-label {
  border-radius: 8px;
  width: max-content;
  padding: 4px 16px;

  &--ended {
    background-color: $gray-6;
  }
}
</style>
