<script setup lang="ts">
import AppLoader from '~/components/UI/AppLoader.vue'

import { fetchSearchProject } from '~/queries/project_service'
import { errorToast } from '~/utils/toast'

import type { ProjectSearch } from '~/types/project'

const props = defineProps( {
  show: Boolean
} )

const emit = defineEmits( [ 'close' ] )

const isShowResults = ref<boolean>( false )

const searchQuery = ref<string>( '' )
const isHasLoading = ref<boolean>( false )

const searchInputRef = ref<HTMLInputElement | null>( null )

function closeModal() {
  emit( 'close' )
}

const projectList = ref<ProjectSearch[]>( [] )

async function handleSearch() {
  if( !searchQuery.value.trim() ) {
    return
  }

  try {
    isHasLoading.value = true
    const { projects } = await fetchSearchProject( searchQuery.value.trim() )
    projectList.value = projects || []
    isShowResults.value = true
  } catch {
    errorToast( 'Something went wrong' )
    projectList.value = []
    isShowResults.value = false
  } finally {
    isHasLoading.value = false
  }
}

function handleKeyPress( event: KeyboardEvent ) {
  if( event.key === 'Enter' ) {
    handleSearch()
  }
}

function handleInput() {
  if( !searchQuery.value.trim() ) {
    isShowResults.value = false
    projectList.value = []
  }
}

const runtimeConfig = useRuntimeConfig()

const imageUrl = computed( () => {
  return runtimeConfig.public.NUXT_PUBLIC_BASE_URL
} )

const getIconProject = ( project: ProjectSearch ) => {
  if( !project.logo_url ) {
    return '/empty-icon.svg'
  }

  return `${ imageUrl.value }${ project.logo_url }`
}

const modal = ref<HTMLDivElement | null>( null )

onMounted( () => {
  nextTick( () => {
    searchInputRef.value?.focus()
  } )
} )
</script>

<template>
  <Transition name="check-status-modal">
    <div
      v-if="props.show"
      ref="modal"
      class="check-status-modal"
      tabindex="0"
      @keyup.esc="closeModal"
    >
      <div
        class="check-status-modal__overlay"
        @click="closeModal"
      />

      <div class="check-status-modal__container">
        <div class="check-status-modal__body">
          <div class="check-status-modal__header">
            <p class="check-status-modal__title h16-semi-bold">
              Check project status
            </p>
            <button
              class="check-status-modal__close-btn"
              aria-label="Close modal"
              @click="closeModal"
            >
              <NuxtIcon
                name="close-button"
                class="check-status-modal__close-icon"
              />
            </button>
          </div>

          <div class="check-status-modal__content">
            <div class="check-status-modal__search-form">
              <input
                ref="searchInputRef"
                v-model.trim="searchQuery"
                type="text"
                placeholder="Search by project name"
                class="check-status-modal__search-input h14"
                @keypress="handleKeyPress"
                @input="handleInput"
              >
              <button
                class="check-status-modal__search-btn"
                @click="handleSearch"
              >
                <span class="check-status-modal__search-text">
                  Search
                </span>
                <NuxtIcon
                  name="search"
                  filled
                  class="check-status-modal__search-icon d-flex al-c jc-c"
                />
              </button>
            </div>
            <div
              v-if="isHasLoading"
              class="check-status-modal__loader d-flex al-c jc-c"
            >
              <AppLoader />
            </div>
            <div
              v-if="!isHasLoading && isShowResults && !projectList.length"
              class="check-status-modal__result"
            >
              <p class="check-status-modal__result-text h14 t-gray t-c">
                No results found
              </p>
            </div>
            <div
              v-if="projectList.length"
              class="check-status-modal__body-content"
            >
              <div
                v-for="(project, index) in projectList"
                :key="index"
                class="check-status-modal__result d-flex column"
              >
                <div class="check-status-modal__result-item d-flex al-c jc-sb">
                  <div class="check-status-modal__result-item-title h14-medium">
                    Project ID
                  </div>
                  <div class="check-status-modal__result-item-value h14 t-gray">
                    {{ project.project_id || 'TBA' }}
                  </div>
                </div>
                <div class="check-status-modal__result-item d-flex al-c jc-sb">
                  <div class="check-status-modal__result-item-title h14-medium">
                    Auction ID
                  </div>
                  <div class="check-status-modal__result-item-value h14 t-gray">
                    {{ project.auction_id_fk || 'TBA' }}
                  </div>
                </div>
                <div class="check-status-modal__result-item d-flex al-c jc-sb">
                  <div class="check-status-modal__result-item-title h14-medium">
                    Name
                  </div>
                  <div class="check-status-modal__result-item-value h14 t-gray">
                    <img
                      :src="getIconProject(project)"
                      :alt="project.project_name"
                      class="check-status-modal__result-item-icon"
                    >
                    {{ project.project_name || 'TBA' }}
                  </div>
                </div>
                <div class="check-status-modal__result-item d-flex al-c jc-sb">
                  <div class="check-status-modal__result-item-title h14-medium">
                    Status
                  </div>
                  <div class="check-status-modal__result-item-value h14 t-green">
                    {{ project.status_display_name }}
                  </div>
                </div>
              </div>
              <slot />
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
.check-status-modal {
  backdrop-filter: blur(10px);
  position: fixed;
  z-index: 1000;
  bottom: 0;
  left: 0;
  right: 0;
  top: 0;
  transition: 0.2s;

  &__overlay {
    background: #b3a3ff3d;
    bottom: 0;
    left: 0;
    right: 0;
    top: 0;
    position: absolute;
  }

  &__container {
    position: fixed;
    inset: 0;
    width: fit-content;
    height: fit-content;
    margin: auto;
    opacity: 1;

    @include phone_wide {
      padding: 0;
      width: 100%;
    }
  }

  &__body {
    position: relative;
    background: $color-bg-quaternary;
    border-radius: 16px;
    width: 764px;
    padding: 0;

    @include phone_wide {
      width: 100%;
    }
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 9px 24px;
    border-bottom: 1px solid $light-black;

    @include phone_wide {
      padding: 9px 24px;
    }
  }

  &__title {
    color: $white;
    margin: 0;

    @include phone_wide {
    }
  }

  &__close-btn {
    background: none;
    border: none;
    cursor: pointer;
    padding: 8px;
    border-radius: 8px;
    transition: background-color 0.2s;

    &:hover {
      background-color: $light-black;
    }
  }

  &__close-icon {
    color: $white;

    &:hover {
      color: $accent-secondary;
    }
  }

  &__content {
    padding: 24px;

    @include phone_wide {
      padding: 24px 16px;
    }
  }

  &__search-form {
    border-radius: 8px;
    background-color: $black-2;
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 0 8px;
  }

  &__search-input {
    flex: 1;
    padding: 22px 16px;
    border-radius: 8px;
    color: $white;
    transition: all 0.2s;

    &::placeholder {
      @include h14();
      color: $gray-5;
    }

    &:focus {
      outline: none;
      border-color: $accent-secondary;
    }

    @include phone_wide {
      padding: 14px 16px;
      font-size: 14px;
    }
  }

  &__search-btn {
    @include h14();
    font-weight: 600;
    line-height: 20px;
    background: $light-black;
    border: none;
    border-radius: 12px;
    padding: 13px 20px;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;

    &:hover {
      background: $light-black-hover;
    }

    &:active {
      transform: translateY(0);
    }

    @include phone_wide {
      padding: 7px 20px;
      justify-content: center;
    }
  }

  &__search-text {
    @include phone_wide {
      display: none;
    }
  }

  &__search-icon {
    width: 20px;
    height: 20px;
  }

  &__loader {
    margin: 24px 0;
  }

  &__result {
    gap: 8px;
    &:not(:last-child) {
      padding-bottom: 24px;
      margin-bottom: 24px;
      border-bottom: 1px solid $black-soft;
    }
  }

  &__body-content {
    margin-top: 24px;
    background-color: $light-black;
    border-radius: 8px;
    padding: 16px;
    max-height: 325px;
    overflow-y: auto;
  }

  &__result-item {
    word-break: break-all;
    gap: 8px;
  }

  &__result-item-title {
    flex-shrink: 0;
  }

  &__result-item-value {
    @include phone_wide {
      line-height: 17px;
    }
  }

  &__result-item-icon {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    object-fit: cover;
    margin-right: 10px;
  }
}
</style>
