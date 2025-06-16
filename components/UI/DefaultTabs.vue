<script setup lang="ts">
const props = defineProps( {
  tabs: {
    type: Array,
    required: true,
  },
  modelValue: {
    type: Number,
    default: 0,
  },
} )

const emit = defineEmits( [ 'update:modelValue' ] )
const selectedIndex = ref( props.modelValue )

watch(
  () => props.modelValue,
  val => {
    selectedIndex.value = val
  },
)

function selectTab( index: number ) {
  selectedIndex.value = index
  emit( 'update:modelValue', index )
}
</script>

<template>
  <div class="tabs">
    <button
      v-for="(tab, index) in tabs"
      :key="index"
      :class="['tab-button h14', { active: selectedIndex === index }]"
      @click="selectTab(index)"
    >
      {{ tab }}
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
}

.tab-button {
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
</style>
