<script setup></script>

<template>
  <button class="button d-flex al-c jc-c">
    <span class="h14">
      <slot />
    </span>
  </button>
</template>

<style scoped lang="scss">
.button {
  position: relative;
  border: 1px solid transparent;
  border-radius: 40px;
  background-origin: border-box;
  background-clip: content-box, border-box;
  overflow: hidden;
  cursor: pointer;
  width: 100%;
  height: 40px;

  background-image: linear-gradient(#363636, #363636), linear-gradient(90deg, #363636 0%, #ffffff 50%, #363636 100%);
  background-size:
    100% 100%,
    200% 100%;
  background-position:
    0 0,
    100% 0%;
  background-repeat: no-repeat;
  transition: background-position 350ms ease-out;

  &:hover {
    background-position:
      0 0,
      0 0;
  }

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
    left: 110%;
    width: 100%;
  }

  span {
    position: relative;
    z-index: 3;
  }
}
</style>
