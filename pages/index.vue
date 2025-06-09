<script setup lang="ts">
import CountdownTimer from '~/components/UI/CountdownTimer.vue'
import DefaultButton from '~/components/UI/DefaultButton.vue'
import ActiveAuctionBlock from '~/components/auction/ActiveAuctionBlock.vue'
import AuctionStructure from '~/components/auction/AuctionStructure.vue'
import EndedAuctionBlock from '~/components/auction/EndedAuctionBlock.vue'
import RulesCard from '~/components/rules/RulesCard.vue'

import { auctionRules } from '~/const/auctionRules'
import type { Project } from '~/types/project'

const activeAuctionProjectList = ref<Project[]>( [
  {
    id: 0,
    name: 'KelVPN',
    description: 'KelVPN is a decentralized, quantum-resistant VPN service that provides the highest level of protection for your network connection, including protection from quantum threats.',
    image: 'kelvpn',
    link: 'https://cellframe.net/',
    total_score: '48 008 / 250 000',
    last_score: 240000,
    range: '1-8',
    bidder: '0x3aaa...2d58',
    crowdloan: true,
    contract: '0x0DAc84a18e5063213cfc4400de2aA0ba6D1EBf73',
    token_name: 'KelVPN',
    max_supply: 0,
    score_per_token: 1,
    url: 'https://kelvpn.com/',
  },
  {
    id: 1,
    name: 'Parachain 1',
    description: 'lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus ut lacus vitae nibh malesuada tincidunt.',
    image: 'kelvpn',
    link: 'https://Parachain.net/',
    total_score: '48 008 / 250 000',
    last_score: 240000,
    range: '1-8',
    bidder: '0x3aaa...2d58',
    crowdloan: true,
    contract: '0x0DAc84a18e5063213cfc4400de2aA0ba6D1EBf73',
    token_name: 'Parachain',
    max_supply: 0,
    score_per_token: 1,
    url: 'https://Parachain.com/',
  }
] )

function toInvestBlock() {
	const investBlock = document.querySelector( '.active-auction-block__auctions' )
	if ( investBlock ) {
		investBlock.scrollIntoView( { behavior: 'smooth', block: 'center' } )
	}
}

</script>

<template>
  <div class="main-page page container">
    <div class="main-page__inner d-flex column al-c t-c jc-с">
      <h1 class="h72-bold">Cellframe <span class="t-accent">Auctions</span></h1>
      <div class="main-page__auction-info d-flex column jc-с al-c">
        <p class="main-page__description h16-light">
          Projects connect to the Cellframe Network by leasing computation slots in quantum-resistant networks for 8-96
          weeks. These slots are allocated through decentralized on-chain auctions, where winning projects bond CELL
          tokens
          for the lease duration.
        </p>
				<div v-if="false" class="main-page__auction-status h60">
          Live now!
        </div>
				<div v-else class="main-page__timer">
					<div
					class="main-page__auction-status main-page__auction-status--timer"
					>
          <CountdownTimer />
        </div>
				<p class="h16-light t-accent">Time to next auction</p>
				</div>
        <div class="main-page__actions-buttons d-flex jc-sb">
          <NuxtLink
            to="/create"
            class="main-page__actions-button w-100"
          >
            <DefaultButton
              :theme="'primary'"
              class="w-100 main-page__actions-button--apply"
            >
              Apply Project
            </DefaultButton>
          </NuxtLink>
          <DefaultButton
            :theme="'primary'"
            class="main-page__actions-button w-100"
						@click="toInvestBlock"
          >
            Invest
          </DefaultButton>
        </div>
      </div>
      <div class="main-page__auction-block">
        <ActiveAuctionBlock :projects="activeAuctionProjectList" />
      </div>
      <div class="main-page__rules-block">
        <div class="main-page__rules-block-title h42-bold">
          Rules of <span class="t-accent">Cellframe Auction</span>
        </div>
        <div class="main-page__rules-block-cards">
          <RulesCard
            v-for="( card, index ) in auctionRules"
            :key="index"
            :card="card"
          />
        </div>
      </div>
      <div class="main-page__structure-block">
        <div class="main-page__structure-block-title h42-bold">
          Auctions <span class="t-accent">structure</span>
        </div>
        <div class="main-page__structure-block-rules w-100">
          <AuctionStructure />
        </div>
      </div>
      <div class="main-page__auction-block">
        <EndedAuctionBlock :projects="activeAuctionProjectList" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.main-page {
  &__auction-info {
    margin-top: 48px;
    max-width: 762px;
  }

  &__auction-status {
    margin-top: 72px;
    margin-bottom: 72px;
    border-radius: 26px;
    padding: 24px 48px;
    background: #1F1F1F;
    box-shadow: $box-shadow;
    max-width: 361px;
    width: 100%;
    border: 1px solid #FFFFFF4C;

		&--timer {
			max-width: 494px;
			margin-bottom: 16px;
		}
  }

	&__timer{
		margin-bottom: 72px;
	}

  &__actions-buttons {
    max-width: 564px;
    width: 100%;
    gap: 30px;
  }

  &__actions-button {
    @include h16-semi-bold();
    width: 100%;
    box-shadow: $box-shadow;

		&--apply{
			@include h16-semi-bold();
		}
  }

  &__auction-block {
    width: 100%;
    max-width: 960px;
    margin-top: 160px;
  }

  &__rules-block, &__structure-block {
    margin-top: 160px;
    width: 100%;
  }

  &__structure-block-rules {
    margin-top: 64px;
  }

  &__rules-block-cards {
    margin-top: 64px;
    display: grid;
    gap: 30px;
    grid-template-columns: repeat(auto-fill, 366px);
  }

}
</style>
