<script setup lang="ts">
import {
	AccordionContent, AccordionHeader, AccordionItem, AccordionRoot, AccordionTrigger,
	TooltipArrow,
	TooltipContent,
	TooltipPortal,
	TooltipProvider,
	TooltipRoot,
	TooltipTrigger
} from 'reka-ui'
import type { Project } from '~/types/project'

const props = defineProps<{
  projects: Project[]
}>()

</script>

<template>
  <div class="accordion">
    <div class="accordion__accordion-table-header">
      <div class="accordion__header-cell h12 t-gray">Project name</div>
      <div class="accordion__header-cell h12 t-gray">Total Score</div>
      <div class="accordion__header-cell h12 t-gray">Last score</div>
      <div class="accordion__header-cell h12 t-gray">Range</div>
      <div class="accordion__header-cell h12 t-gray">Bidder</div>
      <div class="accordion__header-cell h12 t-gray">Crowdloan</div>
      <div class="accordion__header-cell h12 t-gray" />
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
              <div class="accordion__project-name accordion__cell d-flex al-c">
                <NuxtIcon
									name="kelvpn"
									filled
									class="d-flex accordion__name"
									/>
                <span>{{ item.name }}</span>
              </div>
              <div class="accordion__total-score accordion__cell d-flex al-c">{{ item.total_score }}</div>
              <div class="accordion__last-score accordion__cell">
								{{ item.last_score }}
							</div>
              <div class="accordion__range accordion__cell">{{ item.range }}</div>
              <div class="accordion__bidder accordion__cell">
								<ClientOnly>
									<TooltipProvider :delay-duration="100">
										<TooltipRoot>
											<TooltipTrigger as-child>
												<button
													class="h16-light t-gray"
												>
													{{ item.bidder }}
												</button>
											</TooltipTrigger>
											<TooltipPortal>
												<TooltipContent
													side="top"
													align="center"
													class="tooltip-content"
													style="z-index: 9999;"
												>
													{{ item.bidder }}
													<TooltipArrow />
												</TooltipContent>
											</TooltipPortal>
										</TooltipRoot>
								</TooltipProvider>
							</ClientOnly>
							</div>
              <div class="accordion__crowdloan accordion__cell">
								{{ item.crowdloan ? 'Yes' : 'No' }}
							</div>

              <div class="accordion__action">
								<slot name="action" />
              </div>
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionContent class="accordion__accordion-content">
            <div class="accordion__content-inner">
              <div class="accordion__description w-100 h14">
                <div class="accordion__description-column">
                  <ul class="d-flex column al-start h14">
                    <li>KelVPN @0x0DAc84a18e5063213cfc4400de2aA0ba6D1EBf73</li>
                    <li>Token Name: KELVPN</li>
                    <li>MAX Supply: 0 Score Per Token: 1</li>
                    <li>URL: https://kelvpn.com</li>
                  </ul>
                </div>
                <div class="accordion__description-column d-flex column al-start">
                  <div class="accordion__description-title t-s h14-medium">Description:</div>
                  <div class="t-s h14">{{ item.description }}</div>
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
    auto;
    align-items: center;
    height: 64px;
    background-color: $black-soft;
    width: 100%;

    &:hover {
      background-color: var(--mauve-2);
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

  &__cell {
    display: flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding: 22px 0;
  }

  &__description {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }

  &__content-inner {
    padding: 24px 20px;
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

<style>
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

.tooltip-content[data-side="top"] {
  animation-name: slideUp;
}

.tooltip-content[data-side="bottom"] {
  animation-name: slideDown;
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
}</style>
