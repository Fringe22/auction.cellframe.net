<script setup lang="ts">
import {
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionRoot,
  AccordionTrigger,
  TooltipArrow,
  TooltipContent,
  TooltipPortal,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
} from 'reka-ui'
import { useAuctionStore } from '~/store/useAuctionStore'
import { ParticipationType, type ProjectIntoAuction } from '~/types/project'

const props = defineProps<{
  projects: ProjectIntoAuction[],
  slotDuration: number
}>()

const auctionStore = useAuctionStore()

const titleList = [
  {
    title: 'Project name',
    key: 'name',
  },
  {
    title: 'Total Score',
    key: 'total_score',
  },
  {
    title: 'Last score',
    key: 'last_score',
  },
  {
    title: 'Range',
    key: 'range',
  },
  {
    title: 'Bidder',
    key: 'bidder',
  },
  {
    title: 'Crowdloan',
    key: 'crowdloan',
  },
]

const runtimeConfig = useRuntimeConfig()

const imageUrl = computed( () => {
  return runtimeConfig.public.NUXT_PUBLIC_BASE_URL
} )

const getIconProject = ( project: ProjectIntoAuction ) => {
  if( !project.logo_url ) {
    return '/empty-icon.svg'
  }

  return `${ imageUrl.value }${ project.logo_url }`
}
</script>

<template>
  <div class="accordion">
    <div class="accordion__accordion-table-header">
      <template v-for="item in titleList" :key="item.key">
        <div class="accordion__header-cell h12 t-gray">
          {{ item.title }}
        </div>
      </template>
      <div class="accordion__header-cell h12 t-gray" />
    </div>
    <div class="accordion__accordion-table-header accordion__accordion-table-header--mobile h14">
      <div class="accordion__header-cell">
        Auction participants
      </div>
    </div>

    <AccordionRoot
      class="accordion__accordion-root"
      :type="'multiple'"
    >
      <template
        v-for="item in props.projects"
        :key="item.id"
      >
        <AccordionItem
          class="accordion__accordion-item"
          :value="item.id.toString()"
          :as="'div'"
        >
          <AccordionHeader class="accordion__accordion-header">
            <AccordionTrigger class="accordion__accordion-trigger">
              <div class="accordion__winner-mark-mobile">
                <slot name="winner" />
              </div>
              <div class="accordion__project-name accordion__cell d-flex al-c">
                <span class="mobile-visible">
                  Project name
                </span>
                <div class="accordion__project d-flex al-c">
                  <img
                    :src="getIconProject( item )"
                    alt=""
                    class="accordion__project-logo"
                  >
                  <TooltipProvider :delay-duration="300">
                    <TooltipRoot>
                      <TooltipTrigger as-child class="accordion__project-name-text">
                        <button class="h14 t-gray">
                          {{ item.project_name }}
                        </button>
                      </TooltipTrigger>
                      <TooltipPortal>
                        <TooltipContent
                          side="top"
                          class="tooltip-content"
                          style="z-index: 10"
                        >
                          {{ item.project_name }}
                          <TooltipArrow />
                        </TooltipContent>
                      </TooltipPortal>
                    </TooltipRoot>
                  </TooltipProvider>
                </div>
              </div>
              <div class="accordion__total-score accordion__cell d-flex al-c">
                <span class="mobile-visible">
                  Total Score
                </span>
                <span>{{ item.total_votes_sum }} / {{ auctionStore.targetAmount }}</span>
              </div>
              <div class="accordion__last-score accordion__cell">
                <span class="mobile-visible">
                  Last score
                </span>
                <span>{{ '-' }}</span>
              </div>
              <div class="accordion__range accordion__cell">
                <span class="mobile-visible">
                  Range
                </span>
                <span>1-{{ props.slotDuration }}</span>
              </div>
              <div class="accordion__bidder accordion__cell">
                <span class="mobile-visible">
                  Bidder
                </span>
                <ClientOnly>
                  <TooltipProvider :delay-duration="0">
                    <TooltipRoot>
                      <TooltipTrigger as-child>
                        <button class="h14 t-gray">
                          {{ '-' }}
                        </button>
                      </TooltipTrigger>
                      <TooltipPortal>
                        <TooltipContent
                          side="top"
                          class="tooltip-content"
                          style="z-index: 10"
                        >
                          {{ '-' }}
                          <TooltipArrow />
                        </TooltipContent>
                      </TooltipPortal>
                    </TooltipRoot>
                  </TooltipProvider>
                </ClientOnly>
              </div>
              <div class="accordion__crowdloan accordion__cell">
                <span class="mobile-visible">
                  Crowdloan
                </span>
                <span>{{ item.participation_type === ParticipationType.CROWDLOAN ? 'Yes' : 'No' }}</span>
              </div>

              <div class="accordion__action">
                <slot name="action" :project="item" />
              </div>
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionContent class="accordion__accordion-content">
            <div class="accordion__content-inner">
              <div class="accordion__description w-100 h14 t-gray">
                <div class="accordion__description-column">
                  <ul class="d-flex column al-start h14">
                    <li class="accordion__description-item d-flex al-start jc-s w-100">
                      <span>{{ item.project_name }}</span>
                      <span class="word-break-all">
                        {{ item.project_id || 'N/A' }}
                      </span>
                    </li>
                    <li class="accordion__description-item d-flex al-start jc-s w-100">
                      <span class="h14-bold">
                        Token Name:
                      </span>
                      <span>{{ item.project_name }}</span>
                    </li>
                    <li class="accordion__description-item d-flex al-start jc-s w-100">
                      <span class="h14-bold">
                        Score Per Token:
                      </span>
                      <span>N/A</span>
                    </li>
                    <li class="accordion__description-item d-flex al-start jc-s w-100">
                      <span class="h14-bold">
                        MAX Supply:
                      </span>
                      <span>N/A</span>
                    </li>
                    <li class="accordion__description-item d-flex al-start jc-s w-100">
                      <span class="h14-bold">
                        URL:
                      </span>
                      <p>
                        <a
                          v-if="item.site_url"
                          class="link"
                          :href="item.site_url"
                          target="_blank"
                        >
                          {{ item.site_url }}
                        </a>
                        <span v-else>
                          N/A
                        </span>
                      </p>
                    </li>
                  </ul>
                </div>
                <div class="accordion__description-column d-flex column al-start">
                  <div class="accordion__description-title t-s h14-bold">
                    Description:
                  </div>
                  <div class="t-s h14">
                    {{ item.project_description }}
                  </div>
                </div>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </template>
    </AccordionRoot>
  </div>
</template>

<style lang="scss" scoped>
.accordion {
  &__accordion-table-header {
    padding: 0 24px;
    border-bottom: 1px solid $black-1;
    display: grid;
    grid-template-columns:
      2fr
      2fr
      1fr
      1fr
      2fr
      1fr
      1fr;
    align-items: center;
    background-color: $tertiary-black;
    width: 100%;
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;

    @include phone_wide {
      display: none;
    }

    &--mobile {
      display: none;
      @include phone_wide {
        display: grid;
        grid-template-columns: 1fr;
        font-weight: 500;
      }
    }
  }

  &__header-cell {
    display: flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding: 12px 0;
  }

  &__accordion-root {
    width: 100%;
    background-color: $black-soft;
  }

  &__winner-mark-mobile {
    display: none;
    @include phone_wide {
      display: flex;
      width: 100%;
      height: 100%;
    }
  }

  &__accordion-trigger {
    padding: 0 20px;
    border-bottom: 1px solid $black-1;
    display: grid;
    grid-template-columns:
      2fr
      2fr
      1fr
      1fr
      2fr
      1fr
      1fr;
    align-items: center;
    height: 64px;
    background-color: $black-soft;
    width: 100%;

    @include phone_wide {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      height: auto;
      gap: 8px;
      padding: 16px;
    }
  }

  &__accordion-content {
    overflow: hidden;
    background-color: $black-2;

    &[data-state='open'] {
      animation: slideDown 300ms cubic-bezier(0.87, 0, 0.13, 1);
    }

    &[data-state='closed'] {
      animation: slideUp 300ms cubic-bezier(0.87, 0, 0.13, 1);
    }
  }

  &__accordion-item {
    overflow: hidden;
    margin-top: 1px;

    &:first-child {
      margin-top: 0;
    }

    &:last-child {
      border-bottom-left-radius: 4px;
      border-bottom-right-radius: 4px;
    }

    &:focus-within {
      position: relative;
      z-index: 1;
      box-shadow: 0 0 0 2px var(--mauve-12);
    }
  }

  &__name {
    width: 24px;
    height: 24px;
  }

  &__project {
    gap: 8px;
    max-width: 100%;
  }

  &__project-logo {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    object-fit: cover;
    flex-shrink: 0;
  }

  &__project-name-text {
    overflow: hidden;
    text-overflow: ellipsis;
    padding-right: 3px;
  }

  &__cell {
    display: flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding: 22px 0;

    @include phone_wide {
      padding: 0;
      justify-content: space-between;
      width: 100%;
    }
  }

  &__description {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;

    @include phone_wide {
      grid-template-columns: 1fr;
    }
  }

  &__description-item {
    gap: 8px;
    text-align: left;
  }

  &__content-inner {
    padding: 24px 20px;
  }

  &__action {
    @include phone_wide {
      display: none;
    }
  }

  &__description-title {
    color: $white;
  }
}

@keyframes slideDown {
  from {
    height: 0;
  }
  to {
    height: var(--reka-accordion-content-height);
  }
}

@keyframes slideUp {
  from {
    height: var(--reka-accordion-content-height);
  }
  to {
    height: 0;
  }
}
</style>

<style lang="scss">
.tooltip-content {
  background: #1a1a1a;
  padding: 8px 12px;
  border-radius: 6px;
  box-shadow:
    0 4px 12px rgba(0, 0, 0, 0.4),
    0 0 0 1px rgba(255, 255, 255, 0.1);
  max-width: 320px;
  word-break: break-all;
  text-align: center;
}

.tooltip-content[data-side='top'] {
  animation-name: slideUp;
}

.tooltip-content[data-side='bottom'] {
  animation-name: slideDown;
}

.mobile-visible {
  display: none;
  color: $gray-5;
  @include h14();

  @include phone_wide {
    display: flex;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
