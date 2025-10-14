<script setup lang="ts">
import { AxiosError } from 'axios'
import DefaultButton from '~/components/UI/DefaultButton.vue'
import DefaultCheckbox from '~/components/UI/DefaultCheckbox.vue'
import DefaultInput from '~/components/UI/DefaultInput.vue'
import DefaultTabs from '~/components/UI/DefaultTabs.vue'
import DefaultTextArea from '~/components/UI/DefaultTextArea.vue'
import UploadFile from '~/components/UI/UploadFile.vue'

import { useModal } from '~/composables/useModal'
import { fetchCreateProject } from '~/queries/project_service'
import { useStaticStore } from '~/store/useStaticStore'
import { errorToast, successToast } from '~/utils/toast'

import type { ProjectForm } from '~/types/project'
import { ParticipationType } from '~/types/project'

import { seoConfigs, usePageSEO } from '~/composables/useSEO'
// SEO meta tags for project registration page
usePageSEO( seoConfigs.create )

const STORAGE_KEY = 'cellframe-auction-project-form'
const VALIDATION_RULES = {
  projectName: { minLength: 3 },
  description: { minLength: 50, maxLength: 500 },
  airdropAmount: { min: 0.05 }
} as const

interface Tab {
  label: string
  value: number
}

const tabs: Tab[] = [
  {
    label: 'Crowdloan',
    value: ParticipationType.CROWDLOAN
  },
  {
    label: 'Private',
    value: ParticipationType.PRIVATE
  }
]

const useLocalStorage = () => {
  const load = (): Partial<ProjectForm> => {
    if( !import.meta.client ) return {}

    try {
      const stored = localStorage.getItem( STORAGE_KEY )
      return stored ? JSON.parse( stored ) : {}
    } catch ( error ) {
      console.error( 'error localStorage:', error )
      return {}
    }
  }

  const save = ( data: ProjectForm ): void => {
    if( !import.meta.client ) return

    try {
      localStorage.setItem( STORAGE_KEY, JSON.stringify( data ) )
    } catch ( error ) {
      console.error( 'error localStorage:', error )
    }
  }

  const clear = (): void => {
    if( !import.meta.client ) return

    try {
      localStorage.removeItem( STORAGE_KEY )
    } catch ( error ) {
      console.error( 'Error clearing localStorage:', error )
    }
  }

  return { load, save, clear }
}

const { load: loadFromStorage, save: saveToStorage, clear: clearStorage } = useLocalStorage()

const activeTab = ref<ParticipationType>( ParticipationType.CROWDLOAN )

const form = reactive<ProjectForm>( {
  project_name: '',
  site_url: '',
  project_description: '',
  participation_type: ParticipationType.CROWDLOAN,
  airdrop_amount: '',
  airdrop_token_symbol: '',
  contact_email: '',
  requested_slot_duration: 1,
  logo_file: null
} )

const isAgree = ref( false )

onMounted( () => {
  const storedData = loadFromStorage()

  if( storedData.project_name ) form.project_name = storedData.project_name
  if( storedData.site_url ) form.site_url = storedData.site_url
  if( storedData.project_description ) form.project_description = storedData.project_description
  if( storedData.airdrop_amount ) form.airdrop_amount = storedData.airdrop_amount
  if( storedData.airdrop_token_symbol ) form.airdrop_token_symbol = storedData.airdrop_token_symbol
  if( storedData.contact_email ) form.contact_email = storedData.contact_email
  if( storedData.requested_slot_duration !== undefined )
    form.requested_slot_duration = storedData.requested_slot_duration

  if( storedData.participation_type !== undefined ) {
    form.participation_type = storedData.participation_type
    activeTab.value = storedData.participation_type as ParticipationType
  }
} )

export interface ValidationErrors {
  project_name: string
  site_url: string
  project_description: string
  participation_type: string
  airdrop_amount: string | number
  airdrop_token_symbol: string
  contact_email: string
}

const errors = reactive<ValidationErrors>( {
  project_name: '',
  site_url: '',
  project_description: '',
  participation_type: '',
  airdrop_amount: '',
  airdrop_token_symbol: '',
  contact_email: '',
} )

const isSubmitting = ref( false )
const hasSubmissionAttempt = ref( false )

watch( activeTab, newVal => {
  form.participation_type = newVal
} )

watch( () => form.site_url, ( newValue ) => {
  if( newValue && newValue.includes( ' ' ) ) {
    form.site_url = newValue.replace( /\s+/g, '' )
  }
} )

const validateEmail = ( email: string ): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test( email )
}

const validateUrl = ( url: string ): boolean => {
  try {
    new URL( url )
    return true
  } catch {
    return false
  }
}

const validateNumber = ( value: string | number, min: number = 0 ): boolean => {
  const num = typeof value === 'string' ? parseFloat( value ) : value
  return !isNaN( num ) && num >= min
}

const projectNameMinLength = VALIDATION_RULES.projectName.minLength
const descriptionMinLength = VALIDATION_RULES.description.minLength
const descriptionMaxLength = VALIDATION_RULES.description.maxLength

const clearAllErrors = (): void => {
  Object.keys( errors ).forEach( key => {
    const errorKey = key as keyof ValidationErrors
    if( typeof errors[ errorKey ] === 'string' ) {
      ;( errors[ errorKey ] as string ) = ''
    }
  } )
}

const clearFieldError = ( fieldName: keyof ValidationErrors ): void => {
  if( typeof errors[ fieldName ] === 'string' ) {
    ;( errors[ fieldName ] as string ) = ''
  }
}

const validateField = ( fieldName: keyof ValidationErrors ): boolean => {
  clearFieldError( fieldName )

  let isValid = true

  switch ( fieldName ) {
    case 'project_name':
      if( !form.project_name.trim() ) {
        errors.project_name = 'Project name is required'
        isValid = false
      } else if( form.project_name.length < projectNameMinLength ) {
        errors.project_name = `Project name must contain at least ${ projectNameMinLength } characters`
        isValid = false
      }
      break

    case 'site_url':
      if( !form.site_url.trim() ) {
        errors.site_url = 'URL is required'
        isValid = false
      } else if( !validateUrl( form.site_url ) ) {
        errors.site_url = 'Enter a valid URL (e.g. https://example.com)'
        isValid = false
      }
      break

    case 'project_description':
      if( !form.project_description.trim() ) {
        errors.project_description = 'Description is required'
        isValid = false
      } else if( form.project_description.length < descriptionMinLength ) {
        errors.project_description = `Description must contain at least ${ descriptionMinLength } characters`
        isValid = false
      } else if( form.project_description.length > descriptionMaxLength ) {
        errors.project_description = `Description must not exceed ${ descriptionMaxLength } characters`
        isValid = false
      }
      break

    case 'contact_email':
      if( !form.contact_email ) {
        errors.contact_email = 'Email is required'
        isValid = false
      } else if( !validateEmail( form.contact_email ) ) {
        errors.contact_email = 'Enter a valid email address'
        isValid = false
      }
      break

    case 'airdrop_amount':
      if( !form.airdrop_amount ) {
        errors.airdrop_amount = 'Airdrop amount is required'
        isValid = false
      } else if( !validateNumber( form.airdrop_amount, VALIDATION_RULES.airdropAmount.min ) ) {
        errors.airdrop_amount = `Enter a number greater than ${ VALIDATION_RULES.airdropAmount.min }`
        isValid = false
      }
      break

    case 'airdrop_token_symbol':
      if( !form.airdrop_token_symbol ) {
        errors.airdrop_token_symbol = 'Token name is required'
        isValid = false
      }
      break
  }

  return isValid
}

const validateForm = (): boolean => {
  clearAllErrors()

  let isValid = true
  const fieldsToValidate: ( keyof ValidationErrors )[] = [
    'project_name',
    'site_url',
    'project_description',
    'contact_email',
    'airdrop_amount',
    'airdrop_token_symbol',
  ]

  fieldsToValidate.forEach( fieldName => {
    if( !validateField( fieldName ) ) {
      isValid = false
    }
  } )

  return isValid
}

const handleFieldBlur = ( fieldName: keyof ValidationErrors ): void => {
  if( hasSubmissionAttempt.value ) {
    validateField( fieldName )
  }
}

const resetForm = (): void => {
  const initialFormValues: ProjectForm = {
    project_name: '',
    site_url: '',
    project_description: '',
    participation_type: ParticipationType.CROWDLOAN,
    airdrop_amount: '',
    airdrop_token_symbol: '',
    contact_email: '',
    requested_slot_duration: 1,
    logo_file: null
  }

  Object.assign( form, initialFormValues )

  form.participation_type = ParticipationType.CROWDLOAN
  form.requested_slot_duration = 1
  activeTab.value = ParticipationType.CROWDLOAN

  hasSubmissionAttempt.value = false
  clearAllErrors()

  clearStorage()
}

const submitForm = async (): Promise<void> => {
  if( !validateForm() || !isAgree.value ) {
    return
  }

  isSubmitting.value = true

  try {
    await fetchCreateProject( form )
    useModal( {
      modal: 'success',
      data: {
        title: 'Project Under Approval Process',
        message:
          'An admin will reach out to you via the provided contacts to confirm the details.'
      }
    } )
    successToast( 'Successfully submitted' )

    resetForm()
  } catch ( error: unknown ) {
    if( error instanceof AxiosError && error.response?.data?.detail ) {
      errorToast( error.response.data.detail, {} )
    } else {
      errorToast( 'Произошла ошибка при отправке формы', {} )
    }
  } finally {
    isSubmitting.value = false
  }
}

const staticPages = useStaticStore()

const privacyPolicy = computed( () => {
  return staticPages.pages.find( page => page.slug === 'privacy-policy' )
} )

onBeforeUnmount( () => {
  saveToStorage( form )
} )
</script>

<template>
  <div class="page create">
    <div class="create__inner w-100">
      <div class="create__title h28-bold t-c">
        Auction Slot
        <span class="t-accent">
          Registration
        </span>
      </div>
      <form
        class="create__form d-flex column jc-с"
        @submit.prevent="submitForm"
      >
        <div class="create__form-row create__form-row-project-name d-flex jc-sb al-start">
          <div class="create__input-container w-100">
            <DefaultInput
              id="project_name"
              v-model.trim="form.project_name"
              label="Project name"
              type="text"
              :error="errors.project_name"
              @blur="handleFieldBlur('project_name')"
            />
          </div>
          <DefaultTabs
            v-model="activeTab"
            :tabs="tabs"
            class="create__tabs"
          />
        </div>
        <div class="create__form-row">
          <DefaultInput
            id="site_url"
            v-model.trim="form.site_url"
            label="Site URL"
            type="url"
            :error="errors.site_url"
            @blur="handleFieldBlur('site_url')"
          />
        </div>
        <div class="create__form-area">
          <DefaultTextArea
            v-model.trim="form.project_description"
            label="Project description"
            :maxlength="VALIDATION_RULES.description.maxLength"
            :error="errors.project_description"
            @blur="handleFieldBlur('project_description')"
          />
        </div>
        <div class="create__form-row create__form-row--logo">
          <UploadFile
            v-model="form.logo_file"
            hint="File format: JPG, SVG or PNG, max 48px and 1MB"
          />
        </div>
        <div class="create__form-row">
          <DefaultInput
            id="email"
            v-model.trim="form.contact_email"
            label="E-mail address"
            type="email"
            :error="errors.contact_email"
            @blur="handleFieldBlur('contact_email')"
          />
        </div>
        <div class="create__form-row">
          <div class="create__form-row--ticker">
            <div class="create__form-row">
              <DefaultInput
                id="token_symbol"
                v-model.trim="form.airdrop_token_symbol"
                label="Token name (Ticker)"
                type="text"
                :error="errors.airdrop_token_symbol"
                @blur="handleFieldBlur('airdrop_token_symbol')"
              />
            </div>
            <div class="create__form-row">
              <DefaultInput
                id="airdrop"
                v-model.trim="form.airdrop_amount"
                label="Airdrop amount"
                type="number"
                :min="String(VALIDATION_RULES.airdropAmount.min)"
                :error="String(errors.airdrop_amount)"
                @blur="handleFieldBlur('airdrop_amount')"
              />
            </div>
          </div>
          <p class="create__form-row-text t-gray h14">
            This amount will be distributed among those who voted for your project. In case of loss, the funds will be
            returned to your wallet.
          </p>
        </div>
        <div class="create__form-row">
          <DefaultCheckbox v-model="isAgree">
            <template #label>
              <p class="h14 t-gray">
                I agree to the
                <span class="create__form-row--doc t-accent">
                  <NuxtLink :to="`/docs/${privacyPolicy?.slug}`">
                    {{ privacyPolicy?.title }}
                  </NuxtLink>
                </span>
              </p>
            </template>
          </DefaultCheckbox>
        </div>
        <div class="create__form-row create__form-row--button d-flex jc-с al-c">
          <DefaultButton
            type="submit"
            :is-disabled="!isAgree || isSubmitting"
            :is-loading="isSubmitting"
            theme="primary"
            size="s"
            loader-size="s"
          >
            Apply now
          </DefaultButton>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped lang="scss">
.create {
  max-width: 824px;
  margin: 0 auto;

  &__form {
    margin-top: 64px;
    gap: 16px;
  }

  &__form-row {
    gap: 16px;

    &--button {
      width: 100%;
      margin: 16px auto 0;
      border-radius:16px;
      box-shadow: $box-shadow;
    }

    &--ticker {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }

    &--logo {
      margin-bottom: 16px;
    }

    &--doc {
      text-transform: capitalize;
  }
  }

  &__form-row-text {
    padding: 16px 0;
  }

  &__input-container {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  &__form-row-project-name {
    @include phone_wide {
      flex-direction: column;
      gap: 16px;
    }
  }

  &__tabs {
    @include phone_wide {
      width: 100%;
    }
  }
}
</style>
