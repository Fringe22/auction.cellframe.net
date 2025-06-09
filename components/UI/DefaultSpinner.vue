<script setup lang="ts">
const props = defineProps( {
  size: {
    type: String,
    default: 's'
  }
} )
</script>

<template>
  <span class="loader" :class="`loader--${props.size}`" />
</template>

<style scoped lang="scss">
.loader {
    width: 48px;
    height: 48px;
    border: 5px solid #FFF;
    border-bottom-color: transparent;
    border-radius: 50%;
    display: inline-block;
    box-sizing: border-box;
    animation: rotation 1s linear infinite;

		&--s {
			width: 24px;
			height: 24px;
			border: 3px solid #FFF;
			border-bottom-color: transparent;
		}
		&--m {
			width: 32px;
			height: 32px;
			border: 4px solid #FFF;
			border-bottom-color: transparent;
		}

    @keyframes rotation {
    0% {
        transform: rotate(0deg);
    }
    100% {
        transform: rotate(360deg);
    }
  }
}
</style>
