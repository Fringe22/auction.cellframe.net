<template>
  <div class="app-header">
    <nuxt-link class="logo" to="/">
      <img src="/cellframe-logo.svg" alt="">
    </nuxt-link>
    <template v-if="isConnected && !initLoading && celltoken">
      <div class="app-header__details">
        <div class="coin-balance">
          <template v-if="activeNetwork.network_id == 1">
            <div class="coin-balance__amount">{{ userBalanceFormatted(celltoken) }} $CELL</div>
          </template>
          <template v-if="activeNetwork.network_id == 3">
            <div class="coin-balance__amount">{{ userBalanceFormatted(celltoken) }} $CELL</div>
          </template>
        </div>
        <b-taglist class="wallet-block" attached>
          <b-tag size="is-medium" type="is-success">Connected</b-tag>
          <b-tag size="is-medium" class="bg-cell-gray">{{ start_and_end(web3.address) }}</b-tag>
        </b-taglist>
      </div>
    </template>
    <div class="buttons">
      <b-button
        v-if="!isConnected"
        :loading="initLoading"
        class="button btn-sm bg-maroon"
        @click="init"
      >
        Connect Wallet
      </b-button>
      <b-button
        v-if="isConnected && initLoading"
        :loading="initLoading"
        class="button btn-sm bg-maroon"
      >
        Connect Wallet
      </b-button>
      <button
        v-else-if="isConnected"
        class="button btn-sm bg-maroon"
        @click="disconnect"
      >
        Disconnect Wallet
      </button>
    </div>
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex";
const { mapActions, mapGetters } = createNamespacedHelpers('cell')
import BigNumber from "bignumber.js";

export default {
  name: "AppHeader",
  data() {
    return {};
  },
  computed: {
    ...mapGetters([
      'isConnected',
      'initLoading',
      'activeNetwork',
      'web3',
      'celltoken'
    ])
  },
  mounted() {},
  methods: {
    ...mapActions([
      'init',
      'disconnect'
    ]),
    userBalanceFormatted(tokenInfo) {
      return new BigNumber(tokenInfo.userBalance)
        .div(new BigNumber(10).pow(tokenInfo.decimals))
        .toFormat(2);
    },
    intToString(num) {
      return `${(num / si[i].v).toFixed(2).replace(/\.0+$|(\.[0-9]*[1-9])0+$/, "$1") + si[i].s}`;
    },
    start_and_end(str) {
      return str.substr(0, 6) + '...' + str.substr(str.length-4, str.length);
    }
  }
};
</script>

<style lang="sass" scoped>
@import "/assets/utilities/_component-variables.sass"

.logo
  @include size(auto, 100%)
  @include flexbox(row, center, flex-start)

  +mobile
    height: 70px
    img
      height: 30px
</style>
