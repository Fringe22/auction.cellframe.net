<script setup lang="ts">
import DefaultButton from '~/components/UI/DefaultButton.vue'
import DefaultInput from '~/components/UI/DefaultInput.vue'
import DefaultTabs from '~/components/UI/DefaultTabs.vue'
import DefaultTextArea from '~/components/UI/DefaultTextArea.vue'
import { useModal } from '~/composables/useModal'

import { seoConfigs, usePageSEO } from '~/composables/useSEO'
import type { ProjectForm, ValidationErrors } from '~/types/project'

// SEO meta tags for project registration page
usePageSEO( seoConfigs.create )

const STORAGE_KEY = 'cellframe-auction-project-form'

const loadFromStorage = (): Partial<ProjectForm> => {
  if ( import.meta.client ) {
    try {
      const stored = localStorage.getItem( STORAGE_KEY )
      return stored ? JSON.parse( stored ) : {}
    } catch ( error ) {
      console.error( 'error localStorage:', error )
      return {}
    }
  }
  return {}
}

const saveToStorage = ( data: ProjectForm ) => {
  if ( import.meta.client ) {
    try {
      localStorage.setItem( STORAGE_KEY, JSON.stringify( data ) )
    } catch ( error ) {
      console.error( 'error localStorage:', error )
    }
  }
}

// const clearStorage = () => {
//   if ( process.client ) {
//     try {
//       localStorage.removeItem( STORAGE_KEY )
//     } catch ( error ) {
//       console.error( 'error localStorage:', error )
//     }
//   }
// }

const activeTab = ref( 0 )

const storedData = loadFromStorage()
const form = reactive<ProjectForm>( {
  auctionId: storedData.auctionId || '',
  projectName: storedData.projectName || '',
  siteUrl: storedData.siteUrl || '',
  description: storedData.description || '',
  email: storedData.email || '',
  airdropAmount: storedData.airdropAmount || '',
  type: storedData.type || 0,
} )

if ( storedData.type !== undefined ) {
  activeTab.value = storedData.type
}

const errors = reactive<ValidationErrors>( {} )

const isSubmitting = ref( false )

watchEffect( () => {
  saveToStorage( form )
} )

watch( activeTab, newVal => {
  form.type = newVal
} )

const isValidEmail = ( email: string ): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test( email )
}

const isValidUrl = ( url: string ): boolean => {
  try {
    const validUrl = new URL( url )
    return !!validUrl
  } catch {
    return false
  }
}

const projectNameMinLength = 3
const descriptionMinLength = 5
const descriptionMaxLength = 500

const validateForm = (): boolean => {
  Object.assign( errors, {} )

  let isValid = true

  if ( !form.auctionId.trim() ) {
    errors.auctionId = 'Auction ID is required'
    isValid = false
  }

  if ( !form.projectName.trim() ) {
    errors.projectName = 'Project name is required'
    isValid = false
  } else if ( form.projectName.length < projectNameMinLength ) {
    errors.projectName = 'Project name must contain at least 3 characters'
    isValid = false
  }

  if ( !form.siteUrl.trim() ) {
    errors.siteUrl = 'URL is required'
    isValid = false
  } else if ( !isValidUrl( form.siteUrl ) ) {
    errors.siteUrl = 'Enter a valid URL (e.g. https://example.com)'
    isValid = false
  }

  if ( !form.description.trim() ) {
    errors.description = 'Description is required'
    isValid = false
  } else if ( form.description.length < descriptionMinLength ) {
    errors.description = 'Description must contain at least 50 characters'
    isValid = false
  }

  if ( !form.email.trim() ) {
    errors.email = 'Email is required'
    isValid = false
  } else if ( !isValidEmail( form.email ) ) {
    errors.email = 'Enter a valid email address'
    isValid = false
  }

  if ( !form.airdropAmount.trim() ) {
    errors.airdropAmount = 'Airdrop amount is required'
    isValid = false
  } else {
    const amount = parseFloat( form.airdropAmount )
    if ( isNaN( amount ) || amount <= 0 ) {
      errors.airdropAmount = 'Enter a positive number'
      isValid = false
    }
  }

  return isValid
}

const submitForm = async () => {
  if ( !validateForm() ) {
    console.log( 'form errors:', errors )
    return
  }

  isSubmitting.value = true

  try {
    console.log( 'form:', form )

    await new Promise( resolve => setTimeout( resolve, 2000 ) )

    // alert( 'success submitForm' )
    useModal( {
      modal: 'success',
      data: {
        title: 'Project Under Approval Process',
        message:
          'The project is under approval process. You will receive an email with the results of the approval process.',
      },
    } )

    // form.auctionId = ''
    // form.projectName = ''
    // form.siteUrl = ''
    // form.description = ''
    // form.email = ''
    // form.airdropAmount = ''
    // form.type = 0
    // activeTab.value = 0
    // clearStorage()
  } catch ( error ) {
    console.error( 'error submitForm:', error )
    alert( 'error submitForm' )
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="page create">
    <div class="create__inner w-100">
      <div class="create__title h28-bold t-c">
        Auction slot <span class="t-accent">
          registration
        </span>
      </div>
      <div class="create__form d-flex column jc-с">
        <div class="create__form-row">
          <DefaultInput
            id="id"
            v-model="form.auctionId"
            label="Auction ID"
            type="text"
            :error="errors.auctionId"
          />
        </div>
        <div class="create__form-row create__form-row-project-name d-flex jc-sb al-c">
          <div class="create__input-container w-100">
            <DefaultInput
              id="project_name"
              v-model="form.projectName"
              label="Project Name"
              type="text"
              :error="errors.projectName"
            />
          </div>
          <DefaultTabs
            v-model="activeTab"
            :tabs="['Crowdloan', 'Private']"
            class="create__tabs"
          />
        </div>
        <div class="create__form-row">
          <DefaultInput
            id="site_url"
            v-model="form.siteUrl"
            label="Site URL"
            type="text"
            :error="errors.siteUrl"
          />
        </div>
        <div class="create__form-area">
          <DefaultTextArea
            v-model="form.description"
            :maxlength="descriptionMaxLength"
            :error="errors.description"
          />
        </div>
        <div class="create__form-row">
          <DefaultInput
            id="email"
            v-model="form.email"
            label="E-mail address"
            type="email"
            :error="errors.email"
          />
        </div>
        <div class="create__form-row">
          <DefaultInput
            id="airdrop"
            v-model="form.airdropAmount"
            label="Airdrop amount"
            type="text"
            :error="errors.airdropAmount"
          />
          <p class="create__form-row-text t-gray h14">
            This amount will be distributed among those who voted for your project. In case of loss, the funds will be
            returned to your wallet.
          </p>
        </div>
        <div class="create__form-row create__form-row--button d-flex jc-с al-c">
          <DefaultButton
            :is-disabled="isSubmitting"
            :is-loading="isSubmitting"
            :theme="'primary'"
            size="s"
            loader-size="s"
            @click="submitForm"
          >
            {{ isSubmitting ? 'Sending...' : 'Apply now' }}
          </DefaultButton>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.create {
  max-width: 762px;
  margin: 0 auto;

  &__form {
    margin-top: 64px;
    gap: 16px;
  }

  &__form-row {
    gap: 16px;

    &--button {
      max-width: 267px;
      width: 100%;
      margin: 0 auto;
    }
  }

  &__form-row-text {
    padding: 16px;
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
