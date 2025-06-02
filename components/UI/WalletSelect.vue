<script setup lang="ts">
import {
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectItemText,
  SelectPortal,
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectViewport,
} from 'reka-ui'
import DefaultCopyButton from '~/components/UI/DefaultCopyButton.vue'

const fruit = ref()

const vegetables = [ 'Backbone — My wallet | 0x9F…2Uu7 ', 'kelVPN — My wallet | 0x10R…2Uu7' ]

</script>

<template>
  <SelectRoot v-model="fruit">
    <SelectTrigger
      class="SelectTrigger"
    >
      <SelectValue placeholder="Select a wallet..." />
      <DefaultCopyButton v-if="fruit" />
      <NuxtIcon name="chevron" filled />
    </SelectTrigger>

    <SelectPortal>
      <SelectContent
        class="SelectContent"
        style="z-index: 20"
        :side-offset="6"
        :position="'popper'"
        :align="'center'"
      >
        <SelectViewport class="SelectViewport">
          <SelectGroup>
            <SelectItem
              v-for="(option, index) in vegetables"
              :key="index"
              class="SelectItem"
              :value="option"
              :disabled="option === 'Courgette'"
            >
              <SelectItemText>
                {{ option }}
              </SelectItemText>
            </SelectItem>
          </SelectGroup>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>

<style lang="scss" scoped>
.SelectTrigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  padding: 8px 15px;
  gap: 5px;
  @include h14;
  background-color: $light-black;
  outline: none;
}

.SelectTrigger:hover {
  background-color: $color-bg-tertiary;
}

.SelectTrigger[data-placeholder] {
  color: $white;
}

.SelectContent {
  width: 100%;
  overflow: hidden;
  background-color: black;
  border-radius: 6px;
  box-shadow: 0px 10px 38px -10px rgba(22, 23, 24, 0.35), 0px 10px 20px -15px rgba(22, 23, 24, 0.2);
  z-index: 2;
}

.SelectViewport {
  padding: 5px;
  width: 100%;
  margin-top: 6px;
}

.SelectItem {
  @include h14;
  color: $white;
  background-color: $light-black;
  border-radius: 3px;
  display: flex;
  align-items: center;
  height: 40px;
  padding: 0 35px 0 25px;
  position: relative;
  user-select: none;
  width: 100%;

  &:hover {
    background-color: $color-bg-tertiary;
  }
}

.SelectItem[data-disabled] {
  color: var(--mauve-8);
  pointer-events: none;
}

.SelectItem[data-checked] {
  background-color: red;
}

.SelectItem[data-highlighted] {
  outline: none;
  background-color: $color-bg-tertiary;
}

.SelectLabel {
  padding: 0 25px;
  font-size: 12px;
  line-height: 25px;
  color: var(--mauve-11);
}

</style>
