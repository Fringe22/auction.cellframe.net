<script setup>

</script>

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
		background-image: linear-gradient(#4D4D4D, #4D4D4D), linear-gradient(to left, #363636, #FFFFFF);
    background-size: 100% 100%;
    background-repeat: no-repeat;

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
			background: #4D4D4D;
		}
}
</style>
