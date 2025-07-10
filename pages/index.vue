<script setup lang="ts">
import ActiveAuctionBlock from '~/components/auction/ActiveAuctionBlock.vue'
import AuctionStructure from '~/components/auction/AuctionStructure.vue'
import EndedAuctionBlock from '~/components/auction/EndedAuctionBlock.vue'
import RulesCard from '~/components/rules/RulesCard.vue'
import AppLoader from '~/components/UI/AppLoader.vue'
import CountdownTimer from '~/components/UI/CountdownTimer.vue'
import DefaultButton from '~/components/UI/DefaultButton.vue'

import { homeStructuredData, seoConfigs, usePageSEO, useStructuredData } from '~/composables/useSEO'
import { auctionRules } from '~/const/auctionRules'
import { fetchAuctionList } from '~/queries/auction_service'
import { useAuctionStore } from '~/store/useAuctionStore'
import { AuctionStatus, type Auction } from '~/types/auction'

// SEO meta tags for home page
usePageSEO( seoConfigs.home )

// Structured data for improved SEO
useStructuredData( homeStructuredData )

const auctionStore = useAuctionStore()
const isWaitingApproval = ref<boolean>( false )
const checkInterval = ref<NodeJS.Timeout | null>( null )
const statusTransition = ref<boolean>( true )
const isLoading = ref<boolean>( true )
const auction = ref<Auction | null>( null )
const endedAuctionList = ref<Auction[]>( [] )
const displayedAuctionsCount = ref<number>( 1 )
const endedAuctionBlockRef = ref<HTMLElement | null>( null )

const activeAuctionProjectList = computed( () => {
  return auction.value?.projects || []
} )

const activeAuctionStartDate = computed( () => {
  return auction.value ? new Date( auction.value.start_time ) : null
} )

const countDownDate = computed<Date | null>( () => {
  if( !activeAuctionStartDate.value ) {
    return null
  }

  const now = Date.now()
  const targetTime = activeAuctionStartDate.value.getTime()
  const timeLeft = targetTime - now

  if( timeLeft <= 1000 ) {
    return null
  }

  return activeAuctionStartDate.value
} )

const isLiveNow = computed( () => {
  if( !activeAuctionStartDate.value || auction.value?.status !== AuctionStatus.ACTIVE ) {
    return false
  }
  
  const now = Date.now()
  const targetTime = activeAuctionStartDate.value.getTime()
  return targetTime <= now
} )

const infoLiveText = computed( () => {
  if( isLiveNow.value ) {
    return 'Live now!'
  }
  
  if( isWaitingApproval.value ) {
    return 'In processing'
  }
  
  return 'Soon'
} )

async function checkActiveAuction() {
  try {
    const activeList = await fetchAuctionList( AuctionStatus.ACTIVE )
    if( activeList.length > 0 ) {
      statusTransition.value = false
      await nextTick()
      auction.value = activeList[ 0 ]
      auctionStore.setActiveAuction( auction.value )
      isWaitingApproval.value = false
      if( checkInterval.value ) {
        clearInterval( checkInterval.value )
        checkInterval.value = null
      }
      statusTransition.value = true
    }
  } catch ( error ) {
    errorToast( 'Failed to fetch auction data. Please try again later.' )
    console.error( error )
  }
}

async function startPolling( pollingFunction: () => Promise<void> ) {
  if( !checkInterval.value ) {
    checkInterval.value = setInterval( pollingFunction, 20000 )
  }
}

async function stopPolling() {
  if( checkInterval.value ) {
    clearInterval( checkInterval.value )
    checkInterval.value = null
  }
}

async function restartPolling( pollingFunction: () => Promise<void> ) {
  await stopPolling()
  await startPolling( pollingFunction )
}

async function checkMempooledAuction() {
  try {
    isWaitingApproval.value = true
    const mempooledList = await fetchAuctionList( AuctionStatus.MEMPOOLED )
    if( mempooledList.length > 0 ) {
      auction.value = mempooledList[ 0 ]
      await restartPolling( checkActiveAuction )
    } else {
      auction.value = null
    }
  } catch ( error ) {
    errorToast( 'Failed to fetch auction data. Please try again later.' )
    console.error( error )
    isWaitingApproval.value = false
  }
}

let endedAuctionsLoaded = false
let observer: IntersectionObserver | null = null

async function loadEndedAuctions() {
  if( endedAuctionsLoaded ) return
  endedAuctionsLoaded = true
  isLoading.value = true
  try {
    const completedList = await fetchAuctionList( AuctionStatus.COMPLETED )
    if( completedList.length > 0 ) {
      endedAuctionList.value = completedList
    }
  } catch ( error ) {
    console.error( error )
  } finally {
    isLoading.value = false
  }
}

async function onTimerEnd() {
  await checkMempooledAuction()
  await restartPolling( checkMempooledAuction )
}

onMounted( async () => {
  isLoading.value = true
  try {
    const activeList = await fetchAuctionList( AuctionStatus.ACTIVE )
    if( activeList.length > 0 ) {
      auction.value = activeList[ 0 ]
      auctionStore.setActiveAuction( auction.value )
    } else {
      const pendingList = await fetchAuctionList( AuctionStatus.PENDING )
      if( pendingList.length > 0 ) {
        auction.value = pendingList[ 0 ]
      } else {
        const mempooledList = await fetchAuctionList( AuctionStatus.MEMPOOLED )
        if( mempooledList.length > 0 ) {
          auction.value = mempooledList[ 0 ]
          isWaitingApproval.value = true
          await restartPolling( checkActiveAuction )
        }
      }
    }
  } catch ( error ) {
    errorToast( 'Failed to fetch auction data. Please try again later.' )
    console.error( error )
  } finally {
    isLoading.value = false
  }

  observer = new IntersectionObserver( ( entries ) => {
    entries.forEach( entry => {
      if( entry.isIntersecting ) {
        loadEndedAuctions()
      }
    } )
  }, { threshold: 0.2 } )

  if( endedAuctionBlockRef.value ) {
    observer.observe( endedAuctionBlockRef.value )
  }
} )

onBeforeUnmount( () => {
  if( checkInterval.value ) {
    clearInterval( checkInterval.value )
    checkInterval.value = null
  }
  
  if( observer && endedAuctionBlockRef.value ) {
    observer.unobserve( endedAuctionBlockRef.value )
  }
  observer = null
} )

function showMoreEndedAuctions() {
  if( displayedAuctionsCount.value < endedAuctionList.value.length ) {
    displayedAuctionsCount.value++
  }
}

const displayedEndedAuctions = computed( () => {
  return endedAuctionList.value.slice( 0, displayedAuctionsCount.value )
} )

function toInvestBlock() {
  const investBlock = document.querySelector( '.active-auction-block__auctions' )
  if( investBlock ) {
    investBlock.scrollIntoView( { behavior: 'smooth', block: 'center' } )
  }
}

</script>

<template>
  <div class="main-page page container">
    <div class="main-page__inner d-flex column al-c t-c jc-с">
      <h1 class="main-page__title h72-bold">
        Cellframe
        <span class="t-accent">
          Auctions
        </span>
      </h1>
      <div class="main-page__auction-info d-flex column jc-с al-c">
        <p class="main-page__description h16-light">
          Projects connect to the Cellframe Network by leasing computation slots in quantum-resistant networks for
          <span class="t-accent">
            96 weeks.
          </span> These slots are allocated through decentralized on-chain auctions, where winning projects bond CELL tokens for the lease duration.
        </p>
        <div v-if="isLoading" class="main-page__auction-status d-flex jc-c al-c">
          <AppLoader />
        </div>
        <template v-else>
          <div
            v-if="!countDownDate || isLiveNow"
            key="status"
            class="main-page__auction-status h60"
            :class="{ 'main-page__auction-status--waiting': isWaitingApproval }"
          >
            <span v-if="statusTransition" :key="infoLiveText">
              {{ infoLiveText }}
            </span>
          </div>
          <div
            v-else
            key="timer"
            class="main-page__timer"
          >
            <div class="main-page__auction-status main-page__auction-status--timer">
              <CountdownTimer
                :target-date="countDownDate || ''"
                @timer-end="onTimerEnd"
              />
            </div>
            <p class="h16-light t-accent">
              Time to next auction
            </p>
          </div>
        </template>
        <div class="main-page__actions-buttons d-flex jc-sb">
          <NuxtLink
            to="/create"
            class="main-page__actions-button d-flex w-100"
          >
            <DefaultButton
              :theme="'primary'"
              class="w-100 main-page__actions-button--apply"
            >
              Apply Project
            </DefaultButton>
          </NuxtLink>
          <Transition name="fade-scale">
            <DefaultButton
              v-if="auctionStore.activeAuction"
              :theme="'primary'"
              class="main-page__actions-button w-100"
              @click="toInvestBlock"
            >
              Invest
            </DefaultButton>
          </Transition>
        </div>
      </div>
      <div 
        v-if="auctionStore.activeAuction"
        class="main-page__auction-block"
      >
        <ClientOnly>
          <ActiveAuctionBlock
            :projects="activeAuctionProjectList"
            :slot-duration="auctionStore.activeAuction?.slot_duration"
          />
        </ClientOnly>
      </div>
      <div class="main-page__rules-block">
        <div class="main-page__rules-block-title h42-bold">
          Rules of 
          <span class="t-accent">
            Cellframe Auctions
          </span>
        </div>
        <div class="main-page__rules-block-cards">
          <RulesCard
            v-for="(card, index) in auctionRules"
            :key="index"
            :card="card"
          />
        </div>
      </div>
      <div class="main-page__structure-block">
        <div class="main-page__structure-block-title h42-bold">
          Auctions
          <span class="t-accent">
            Structure
          </span>
        </div>
        <div class="main-page__structure-block-rules w-100">
          <AuctionStructure />
        </div>
      </div>
      <div
        ref="endedAuctionBlockRef" 
        class="main-page__auction-block main-page__auction-block--ended d-flex column"
      >
        <div v-if="isLoading" class="d-flex jc-c al-c">
          <AppLoader />
        </div>
        <ClientOnly>
          <template v-if="endedAuctionList.length">
            <EndedAuctionBlock
              v-for="auction in displayedEndedAuctions"
              :key="auction.id"
              :auction="auction"
            />
            <div 
              v-if="displayedAuctionsCount < endedAuctionList.length" 
              class="main-page__show-more-button-block"
            >
              <DefaultButton
                color="secondary"
                theme="primary"
                size="l"
                class="main-page__show-more-button"
                @click="showMoreEndedAuctions"
              >
                Show more
              </DefaultButton>
            </div>
          </template>
        </ClientOnly>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.main-page {
  &__title {
    @include phone_wide {
      @include h56();
    }
  }

  &__auction-info {
    margin-top: 48px;
    max-width: 762px;

    @include phone_wide {
      margin-top: 24px;
    }
  }

  &__auction-status {
    margin-top: 72px;
    margin-bottom: 72px;
    border-radius: 26px;
    padding: 24px 48px;
    background: #1f1f1f;
    box-shadow: $box-shadow;
    max-width: 371px;
    width: 100%;
    border: 1px solid #ffffff4c;

    &--timer {
      max-width: 494px;
      margin-bottom: 16px;

      @include phone_wide {
        max-width: 100%;
        width: 100%;
      }
    }

    @include tablet {
      margin-top: 48px;
      padding: 16px 32px;
    }

    @include phone_wide {
      padding: 16px 0;
    }

    &--waiting {
      max-width: 485px;
    }
  }

  &__timer {
    margin-bottom: 72px;

    @include phone_wide {
      width: 100%;
      margin-bottom: 48px;
    }
  }

  &__actions-buttons {
    max-width: 564px;
    width: 100%;
    gap: 30px;
    height: 55px;

    @include phone_wide {
      flex-direction: column;
      gap: 16px;
      height: auto;
    }
  }

  &__actions-button {
    @include h16-semi-bold();
    width: 100%;
    box-shadow: $box-shadow;

    &--apply {
      @include h16-semi-bold();
    }

    @include phone_wide {
      height: 55px;
    }
  }

  &__auction-block {
    width: 100%;
    max-width: 960px;
    margin-top: 160px;

    @include phone_wide {
      margin-top: 120px;
    }

    &--ended {
      gap: 64px;
    }
  }

  &__rules-block,
  &__structure-block {
    margin-top: 160px;
    width: 100%;

    @include phone_wide {
      margin-top: 120px;
    }
  }

  &__structure-block-rules {
    margin-top: 64px;

    @include phone_wide {
      margin-top: 32px;
    }
  }

  &__rules-block-cards {
    margin-top: 64px;
    display: grid;
    gap: 30px;
    grid-template-columns: repeat(auto-fill, minmax(200px, 366px));

    @media (max-width: 1220px) {
      grid-template-columns: repeat(2, 1fr);
      justify-content: center;
      width: 100%;
    }

    @include phone_wide {
      margin-top: 32px;
      grid-template-columns: repeat(1, 1fr);
      gap: 16px;
    }
  }

  &__show-more-button-block {
    max-width: 267px;
    width: 100%;
    margin: 0 auto;
  }

  &__show-more-button {
    width: 100%;
    box-shadow: $box-shadow;
  }
}

</style>
