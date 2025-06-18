<script setup>
const props = defineProps( {
  theme: {
    type: String,
    default: 'default',
  },
  label: {
    type: String,
    required: true,
  },
  id: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    default: 'text',
  },
  placeholder: {
    type: Boolean,
    default: true,
  },
  maxlength: {
    type: [ Number, String ],
    default: null,
  },
  error: {
    type: String,
    default: '',
  },
} )

const emit = defineEmits( [ 'blur' ] )

const model = defineModel( {
  type: [ String, Number ],
  default: '',
} )

const inputElement = ref( null )

const handleBlur = ( event ) => {
  emit( 'blur', event )
}

defineExpose( {
  inputElement,
} )
</script>

<template>
  <div class="input-container">
    <div
      class="input-wrapper"
      :class="{
        'input-wrapper--error': error,
        'input-wrapper--theme-default': theme === 'default',
        'input-wrapper--theme-dark': theme === 'dark',
      }"
    >
      <input
        :id="id"
        ref="inputElement"
        v-model="model"
        :type="props.type"
        :placeholder="props.placeholder ? ' ' : undefined"
        :maxlength="props.maxlength"
        @blur="handleBlur"
      >
      <label :for="id">
        {{ props.label }}
      </label>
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
.input-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.input-wrapper {
  position: relative;
  background-color: $light-block;
  border-radius: 8px;
  padding: 0 1rem;
  display: flex;
  align-items: center;
  height: 64px;
  width: 100%;
  border: 1px solid transparent;
  transition: border-color 0.2s ease;

  &--error {
    border-color: $red;
  }
}

input {
  @include h14();
  width: 100%;
  background: transparent;
  border: none;
  outline: none;
  z-index: 1;
  height: 100%;

  &:-webkit-autofill,
  &:-webkit-autofill:hover,
  &:-webkit-autofill:focus,
  &:-webkit-autofill:active {
    -webkit-box-shadow: 0 0 0 30px transparent inset !important;
    box-shadow: 0 0 0 30px transparent inset !important;

    -webkit-text-fill-color: $white !important;
    color: $white !important;

    -webkit-transition: background-color 5000s ease-in-out 0s;
    transition: background-color 5000s ease-in-out 0s;
  }

  &:-moz-autofill {
    background-color: transparent !important;
    box-shadow: 0 0 0 30px $light-block inset !important;
    color: $white !important;
  }
}

label {
  @include h14();
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: $gray-5;
  pointer-events: none;
  transition: 0.2s ease all;
}

input:focus + label,
input:not(:placeholder-shown) + label {
  transform: translateY(-2rem);
  color: $gray-6;
  @include h12-light();
}

.input-wrapper--error label {
  color: $red;
}

.input-wrapper--theme-dark {
  background-color: $black-2;
}

.input-error {
  @include h12-light();
  color: $red;
  margin-top: 4px;
  margin-left: 16px;
}
</style>
