<script setup>
import { copyToast } from '~/utils/toast'

const props = defineProps( {
  copyText: {
    type: [ String, Number ],
    default: ''
  }
} )
const isSuccessCopy = ref( false )

const copyContent = async event => {
  event.stopPropagation()
  event.stopImmediatePropagation()
  event.preventDefault()

  try {
    await navigator.clipboard.writeText( props.copyText )
    copyToast( 'Copied to clipboard', {
      timeout: 1200
    } )
    isSuccessCopy.value = true
    setTimeout( () => {
      isSuccessCopy.value = false
    }, 1500 )
  } catch ( err ) {
    console.error( 'Failed to copy: ', err )
  }
}

const handleMouseDown = event => {
  event.stopPropagation()
  event.stopImmediatePropagation()
  event.preventDefault()
}

const handlePointerDown = event => {
  event.stopPropagation()
  event.stopImmediatePropagation()
  event.preventDefault()
}
</script>

<template>
  <button
    class="copy-button"
    type="button"
    @click.stop.prevent="copyContent"
    @mousedown.stop.prevent="handleMouseDown"
    @pointerdown.stop.prevent="handlePointerDown"
    @touchstart.stop.prevent
  >
    <NuxtIcon
      name="copy"
      filled
    />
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
