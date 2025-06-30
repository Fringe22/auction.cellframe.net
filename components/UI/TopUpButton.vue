<script setup lang="ts">
</script>

<template>
  <button class="top-up-button d-flex al-c jc-c">
    <NuxtIcon
      name="arrow-up-icon"
      filled
      class="top-up-button__icon d-flex"
    />
  </button>
</template>

<style scoped lang="scss">
.top-up-button {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: rgba(54, 54, 54, .32);
  box-shadow: 0 0 12px 0 #00000052;
  z-index: 10;
  transition: background-color .3s ease-in-out;

  &:hover {
    background-color: $primary-light-action;
  }

  &__icon {
    width: 20px;
    height: 20px;
  }
}
</style>
