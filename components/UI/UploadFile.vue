<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'

const emit = defineEmits( [ 'update:modelValue' ] )

const props = withDefaults(
  defineProps<{
    modelValue?: File | null
    hint?: string
    accept?: string
    maxSizeMb?: number
  }>(),
  {
    modelValue: null,
    hint: 'File format: JPG or PNG, max 24x24px and 1MB',
    accept: 'image/jpeg, image/png, image/svg+xml',
    maxSizeMb: 1
  }
)

const fileInput = ref<HTMLInputElement | null>( null )
const isDragging = ref( false )
const error = ref( '' )
const imageUrl = ref<string | null>( null )

const selectedFileName = computed( () => props.modelValue?.name )

watch(
  () => props.modelValue,
  newValue => {
    if ( imageUrl.value ) {
      URL.revokeObjectURL( imageUrl.value )
    }
    if ( newValue ) {
      imageUrl.value = URL.createObjectURL( newValue )
    } else {
      imageUrl.value = null
    }
  }
)

onUnmounted( () => {
  if ( imageUrl.value ) {
    URL.revokeObjectURL( imageUrl.value )
  }
} )

const handleFileChange = ( event: Event ) => {
  const target = event.target as HTMLInputElement
  if ( target.files?.length ) {
    validateAndEmitFile( target.files[ 0 ] )
  }
}

const onDrop = ( event: DragEvent ) => {
  isDragging.value = false
  if ( event.dataTransfer?.files?.length ) {
    validateAndEmitFile( event.dataTransfer.files[ 0 ] )
  }
}

const validateAndEmitFile = ( file: File ) => {
  error.value = ''
  const acceptedTypes = props.accept.split( ',' ).map( t => t.trim() )
  if ( !acceptedTypes.includes( file.type ) ) {
    error.value = 'Invalid file format. Please upload JPG, SVG or PNG.'
    emit( 'update:modelValue', null )
    return
  }

  const maxSizeInBytes = props.maxSizeMb * 1024 * 1024
  if ( file.size > maxSizeInBytes ) {
    error.value = `File size exceeds the limit of ${ props.maxSizeMb }MB.`
    emit( 'update:modelValue', null )
    return
  }

  emit( 'update:modelValue', file )
}

const openFileDialog = () => {
  fileInput.value?.click()
}

const clearFile = () => {
  emit( 'update:modelValue', null )
  error.value = ''
  if ( fileInput.value ) {
    fileInput.value.value = ''
  }
}
</script>

<template>
  <div class="upload-file">
    <div
      class="upload-file__dropzone"
      :class="{
        'upload-file__dropzone--dragging': isDragging,
        'upload-file__dropzone--has-file': modelValue,
      }"
      @click="openFileDialog"
      @dragover.prevent="isDragging = true"
      @dragleave.prevent="isDragging = false"
      @drop.prevent="onDrop"
    >
      <input
        ref="fileInput"
        type="file"
        class="upload-file__input"
        :accept="accept"
        @change="handleFileChange"
      >
      <div
        v-if="!modelValue"
        class="upload-file__placeholder"
      >
        <p class="h14">
          <span class="t-accent">
            Choose a file
          </span>
          or drag it here
        </p>
      </div>
      <div
        v-else
        class="upload-file__preview"
      >
        <img
          v-if="imageUrl"
          :src="imageUrl"
          class="upload-file__thumbnail"
          alt="File preview"
        >
        <span class="h12-light">
          {{ selectedFileName }}
        </span>
        <button
          type="button"
          class="upload-file__clear-btn"
          @click.stop="clearFile"
        >
          <NuxtIcon
            name="close-icon"
            filled
            class="upload-file__clear-icon d-flex"
          />
        </button>
      </div>
    </div>
    <div
      v-if="hint && !error"
      class="upload-file__hint h14 t-gray"
    >
      {{ hint }}
    </div>
    <div
      v-if="error"
      class="upload-file__error h14 t-error"
    >
      {{ error }}
    </div>
  </div>
</template>

<style scoped lang="scss">
.upload-file {
  width: 100%;

  &__dropzone {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 19px 0;
    border: 1px dashed $primary-light-action;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.2s ease;
    background-color: $black-2;

    &:hover {
      background-color: $light-block;
    }

    &--dragging {
      background-color: rgba($primary-light-action, 0.1);
    }

    &--has-file {
      justify-content: flex-start;
      padding: 8px 16px;
    }
  }

  &__input {
    display: none;
  }

  &__hint,
  &__error {
    margin-top: 8px;
    text-align: left;
  }

  &__error {
    color: $red;
  }

  &__preview {
    display: flex;
    align-items: center;
    gap: 16px;
    width: 100%;
  }

  &__thumbnail {
    flex-shrink: 0;
    width: 24px;
    height: 24px;
    border-radius: 40px;
    object-fit: cover;
  }

  &__clear-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: auto;
    padding: 6px;
    background: none;
    border: none;
    cursor: pointer;
    transition: background-color 0.2s;

    &:hover {
      background-color: $light-black;
    }
  }

  &__clear-icon {
    width: 20px;
    height: 20px;
  }
}
</style>
