<script setup lang="ts">
const props = defineProps( {
  card: {
    type: Object,
    default: () => ( {} ),
  },
} )
</script>

<template>
  <div class="rules-card t-s t-gray h14">
    <div class="rules-card__number h20-semi-bold">
      {{ props.card.number }}
    </div>
    <div class="rules-card__description">
      {{ props.card.text }}
    </div>
    <div
      v-if="props.card.additional_text"
      class="rules-card__additional-text"
    >
      {{ props.card.additional_text }}
    </div>
  </div>
</template>

<style scoped lang="scss">
.rules-card {
  background-color: rgba(37, 37, 37, 0.8);
  padding: 32px;
  border-radius: 8px;

  &__number {
    color: $white;
    margin-bottom: 16px;

    @include phone_wide{
      margin-bottom: 8px;
    }
  }

  &__additional-text {
    margin-top: 25px;
  }
}
</style>
