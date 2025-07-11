<script setup lang="ts">
import { PopoverArrow, PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger } from 'reka-ui'

const isOpen = ref( false )
const isHoveringContent = ref( false )
const isHoveringTrigger = ref( false )
const triggerTimer = ref<number | null>( null )
const contentTimer = ref<number | null>( null )

onBeforeUnmount( () => {
  if( triggerTimer.value ) window.clearTimeout( triggerTimer.value )
  if( contentTimer.value ) window.clearTimeout( contentTimer.value )
} )

const handleTriggerMouseEnter = () => {
  if( triggerTimer.value ) window.clearTimeout( triggerTimer.value )
  isHoveringTrigger.value = true
  isOpen.value = true
}

const handleTriggerMouseLeave = () => {
  isHoveringTrigger.value = false
  if( triggerTimer.value ) window.clearTimeout( triggerTimer.value )
  triggerTimer.value = window.setTimeout( () => {
    if( !isHoveringContent.value ) {
      isOpen.value = false
    }
  }, 50 )
}

const handleContentMouseEnter = () => {
  if( contentTimer.value ) window.clearTimeout( contentTimer.value )
  isHoveringContent.value = true
}

const handleContentMouseLeave = () => {
  isHoveringContent.value = false
  if( contentTimer.value ) window.clearTimeout( contentTimer.value )
  contentTimer.value = window.setTimeout( () => {
    if( !isHoveringTrigger.value ) {
      isOpen.value = false
    }
  }, 50 )
}
</script>

<template>
  <PopoverRoot v-model:open="isOpen">
    <PopoverTrigger
      class="PopoverTrigger"
      aria-label="Update dimensions"
      @mouseenter="handleTriggerMouseEnter"
      @mouseleave="handleTriggerMouseLeave"
    >
      <slot name="trigger" />
    </PopoverTrigger>
    <PopoverPortal>
      <PopoverContent
        :avoid-collisions="true"
        side="bottom"
        :side-offset="5"
        class="PopoverContent d-flex al-c t-c jc-c"
        style="z-index: 9999999"
        @mouseenter="handleContentMouseEnter"
        @mouseleave="handleContentMouseLeave"
      >
        <div>
          <slot name="content" />
        </div>
        <PopoverArrow class="PopoverArrow" />
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>

<style lang="scss">
.PopoverTrigger {
  // width: 100%;
  max-width: inherit;
  width: inherit;
}
.PopoverContent {
  @include h14();
  border-radius: 4px;
  padding: 10px 15px;
  max-width: 260px;
  width: max-content;
  background-color: $black-soft;
  border: 1px solid $light-black;
  word-wrap: break-word;
  word-break: break-all;
  box-shadow:
    hsl(206 22% 7% / 35%) 0px 10px 38px -10px,
    hsl(206 22% 7% / 20%) 0px 10px 20px -15px;
  animation-duration: 400ms;
  animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform, opacity;
}

.PopoverContent[data-state='open'][data-side='top'] {
  animation-name: slideDownAndFade;
}
.PopoverContent[data-state='open'][data-side='right'] {
  animation-name: slideLeftAndFade;
}
.PopoverContent[data-state='open'][data-side='bottom'] {
  animation-name: slideUpAndFade;
}
.PopoverContent[data-state='open'][data-side='left'] {
  animation-name: slideRightAndFade;
}

.PopoverArrow {
  fill: $black-1;
}

@keyframes slideUpAndFade {
  from {
    opacity: 0;
    transform: translateY(2px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideRightAndFade {
  from {
    opacity: 0;
    transform: translateX(-2px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideDownAndFade {
  from {
    opacity: 0;
    transform: translateY(-2px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideLeftAndFade {
  from {
    opacity: 0;
    transform: translateX(2px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>
