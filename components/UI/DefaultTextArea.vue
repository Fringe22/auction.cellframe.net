<script setup>
const props = defineProps( {
  modelValue: {
    type: String,
    default: ''
  },
  maxlength: {
    type: Number,
    default: 500
  },
  label: {
    type: String,
    default: 'Project description'
  },
  id: {
    type: String,
    default: 'project-description'
  },
  error: {
    type: String,
    default: ''
  }
} )

const emit = defineEmits( [ 'update:modelValue', 'blur' ] )

const description = computed( {
  get: () => props.modelValue,
  set: value => {
    emit( 'update:modelValue', value )
  }
} )

const handleBlur = ( event ) => {
  emit( 'blur', event )
}
</script>

<template>
  <div class="textarea-wrapper">
    <div
      class="textarea-container"
      :class="{ 'textarea-container--error': error }"
    >
      <textarea
        :id="props.id"
        v-model="description"
        placeholder=" "
        :maxlength="props.maxlength"
        @blur="handleBlur"
      />
      <label :for="props.id">
        {{ props.label }}
      </label>
      <ClientOnly>
        <div class="char-counter">
          {{ description.length }}/{{ props.maxlength }}
        </div>
      </ClientOnly>
    </div>
    <div
      v-if="description.length > props.maxlength"
      class="error-text"
    >
      The maximum allowed number of characters is {{ props.maxlength }}
    </div>
    <div
      v-if="error"
      class="input-error"
    >
      {{ error }}
    </div>
  </div>
</template>

<style scoped lang="scss">
.textarea-wrapper {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.textarea-container {
  position: relative;
  background-color: $light-block;
  border-radius: 8px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  border: 1px solid transparent;
  transition: border-color 0.2s ease;

  &--error {
    border-color: $red;
  }
}

textarea {
  @include h14();
  width: 100%;
  height: 152px;
  background: transparent;
  border: none;
  outline: none;
  resize: none;
  z-index: 1;
  color: $white;
}

label {
  @include h14();
  position: absolute;
  top: 1rem;
  left: 1rem;
  color: $gray-5;
  pointer-events: none;
  transition: 0.2s ease all;
}

textarea:focus + label,
textarea:not(:placeholder-shown) + label {
  @include h12();
  transform: translateY(-1.3rem);
  color: $gray-6;
}

.textarea-container--error label {
  color: $red;
}

.char-counter {
  @include h14();
  align-self: flex-end;
  color: $gray-5;
}

.error-text {
  @include h12-light();
  color: $red;
  margin-left: 16px;
  margin-top: 4px;
}

.input-error {
  @include h12-light();
  color: $red;
  margin-top: 4px;
  margin-left: 16px;
}
</style>
