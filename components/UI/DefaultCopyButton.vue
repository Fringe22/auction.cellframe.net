<script setup>
const props = defineProps( {
  copyText: {
    type: [ String, Number ],
    default: ''
  }
} )
const isSuccessCopy = ref( false )

const copyContent = async () => {
  try {
    await navigator.clipboard.writeText( props.copyText )
    isSuccessCopy.value = true
    setTimeout( () => {
      isSuccessCopy.value = false
    }, 1500 )
  } catch ( err ) {
    console.error( 'Failed to copy: ', err )
  }
}

</script>

<template>
  <button
    class="copy-button"
    type="button"
    @click="copyContent"
  >
    <NuxtIcon name="copy" filled />
  </button>
</template>

<style scoped lang="scss">
.copy-button {
  transition: all ease-out 0.2s;

  &:hover {
    color: $primary;
  }
}
</style>
