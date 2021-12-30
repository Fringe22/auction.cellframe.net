<template>
  <div class="card">
    <div class="modal-card-head">
      <h4>Add BID TOKEN</h4>
    </div>
    <div class="modal-card-body">
      <b-field label="Chain">
        <b-select v-model="info.chainId" required >
          <option value="4">Ethereum</option>
          <option value="56">Binance Smart chain</option>
        </b-select>
      </b-field>
      <b-field label="Token Address" custom-class="label">
        <b-input v-model="info.tokenAddress" required />
      </b-field>
      <b-field label="Name">
        <b-input v-model="info.name" required/>
      </b-field>
      <!-- <b-field label="Symbol">
        <b-input v-model="info.tokenSymbol" type="url" disabled />
      </b-field> -->
      <b-field label="Score">
        <b-input v-model="info.score" required />
      </b-field>
      <b-field label="Type">
        <b-select v-model="info.tokenType" required >
          <option value="token">TOKEN</option>
          <option value="lptoken">LP TOKEN</option>
        </b-select>
      </b-field>
      <b-field label="Age Rank" v-if="info.tokenType == 'lptoken'">
        <b-input v-model="info.ageRank" required />
      </b-field>
    </div>
    <footer class="modal-card-foot">
      <b-button class="button btn-sm bg-maroon" :loading="isLoading" @click="add">
        ADD
      </b-button>
    </footer>
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex";
import Web3 from 'web3';
const { mapActions, mapGetters } = createNamespacedHelpers("cell");
export default {
  name: "ApplyModal",
  props: {
    info
  }
  data() {
    return {
      isLoading: false,
      info: {
        chainId: '',
        tokenAddress: '',
        name: '',
        tokenSymbol: 'CELL',
        decimal: 18,
        score: '',
        tokenType: '',
        ageRank: ''
      }
    };
  },
  computed: {
    ...mapGetters(["isConnected", "celltoken"]),
  },
  watch: {
    isConnected(connected) {
      if (!connected) {
        this.$parent.close()
      }
    }
  },
  mounted() {
    
  },
  methods: {
    ...mapActions(["addBidToken"]),
    async add() {
      console.log('info: ', this.info);
      if (this.info.tokenAddress === '' || this.info.chainId === '' || this.info.score == '' ) {
        this.$buefy.toast.open({
          duration: 2000,
          message: 'Fill the missing inputs.',
          type: 'is-warning'
        })
        return;
      }
      
      try {
        this.isLoading = true;
        await this.addBidToken({
         ...this.info 
        })
        this.$buefy.toast.open({
          duration: 3000,
          message: "Successfully added!",
          type: "is-success"
        });
      } catch (err) {
        console.log(err)
        this.$buefy.toast.open({
          duration: 3000,
          message: "Failed to add a participant",
          type: "is-danger"
        });
      } finally {
        this.isLoading = false;
        this.$parent.close()
      }
    }
  }
};
</script>

<style lang="sass" scoped>
@import "/assets/utilities/_component-variables.sass"

$color: #ffffff

.modal-card-body
  padding: $margin * 2.3
  background: #080025
  border-bottom: 4px solid #2D176A
  color: #ffffff
  border-radius: 0px
  // @include size(100%, 100%)

.label 
  color: #ffffff

.modal-card-head
  padding: $margin $margin * 2.3
  background: #080025
  color: #FFF
  border-bottom: 4px solid #2D176A
  border-radius: 0px

.modal-card-foot
  background: #080025
  padding-right: $margin * 2.3
  justify-content: flex-end
  border: none
  border-radius: 0px

.message
  margin-top: $margin
  background: #2D176A
  border: none
  color: #fff
  padding: 1.25em 1.5em
  h5
    margin-bottom: $margin
    color: #CE1C58

.card
  border: 6px solid #2D176A

.claim-cell
  margin-top: $margin
  &__field
    color: #FFF
    &:not(first-child)
      margin-top: $margin * 2
    &-input
      border: 3px solid #2D176A
      padding: $margin $margin * 1.5
      margin: 0em 0em
      box-shadow: none
      font-size: 1rem
      height: auto
      width: 100%
      font-weight: 600
      color: #FFF
      background: #050117

.gas-fee
  +is-relative
  margin: $margin * 2 auto $margin / 6
  font-size: 18px
  font-weight: 700
  color: #CE1C58
  +is-block

.copy-button
  width: 15px
  height: auto
  min-width: 15px
  display: block
  margin-right: $margin / 2
  margin-top: 3px
  opacity: 0.6
  &:hover
    opacity: 1

.swap-details
  display: flex !important
  @include flexbox(row-reverse, center, flex-end)
  font-size: 1em !important
  color: #FFF !important
  line-height: 1
  margin-top: $margin / 2
</style>
