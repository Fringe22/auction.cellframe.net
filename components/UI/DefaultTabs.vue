<script setup lang="ts">
interface Tab {
  label: string
  value: number
}

const props = defineProps( {
  tabs: {
    type: Array as () => Tab[],
    required: true
  },
  modelValue: {
    type: Number,
    required: true
  }
} )

const emit = defineEmits( [ 'update:modelValue' ] )
const selectedIndex = ref( props.modelValue )

watch(
  () => props.modelValue,
  val => {
    selectedIndex.value = val
  },
  { immediate: true }
)

function selectTab( tab: { value: number } ) {
  selectedIndex.value = tab.value
  emit( 'update:modelValue', tab.value )
}
</script>

<template>
  <div class="tabs">
    <button
      v-for="tab in tabs"
      :key="tab.value"
      type="button"
      :class="['tabs__tab-button h14', { active: selectedIndex === tab.value }]"
      @click="selectTab( tab )"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<style scoped lang="scss">
.tabs {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  background-color: transparent;
  padding: 8px;
  border-radius: 9999px;
  border: 1px solid #2c2c2c;
  height: 100%;
  gap: 8px;

  &__tab-button {
    padding: 8px 24px;
    border: none;
    border-radius: 9999px;
    color: $white;
    cursor: pointer;
    transition: background-color 0.2s;
    background-color: #272727;

    &.active {
      background-color: $primary-light-action;
    }

    &:hover:not(.active) {
      background-color: rgba(255, 255, 255, 0.1);
    }
  }
}
</style>
