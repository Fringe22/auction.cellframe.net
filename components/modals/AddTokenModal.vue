<template>
  <div class="card">
    <div class="modal-card-head">
      <h4 v-if="isEdit">Edit Token Info</h4>
      <h4 v-else>Add BID TOKEN</h4>
    </div>
    <div class="modal-card-body">
      <b-field label="Chain">
        <b-select v-model="info.chainId" required >
          <option value="1">Ethereum</option>
          <option value="56">Binance Smart chain</option>
          <option value="4">Rinkeby</option>
          <option value="97">BSC Testnet</option>
        </b-select>
      </b-field>
      <b-field label="Token Address" custom-class="label">
        <b-input v-model="info.tokenAddress" required />
      </b-field>
      <b-field label="Name">
        <b-input v-model="info.tokenName" required/>
      </b-field>
      <!-- <b-field label="Symbol">
        <b-input v-model="info.tokenSymbol" type="url" disabled />
      </b-field> -->
      <b-field label="Score">
        <b-input v-model="info.score" required />
      </b-field>
      <b-field label="Type">
        <b-select v-model="info.tokenType" required >
          <option value="1">TOKEN</option>
          <option value="2">LP TOKEN</option>
        </b-select>
      </b-field>
      <b-field label="Age Rank" v-if="info.tokenType == '2'">
        <b-input v-model="info.ageRank" required />
      </b-field>
    </div>
    <footer class="modal-card-foot">
      <b-button v-if="isEdit" class="button btn-sm bg-maroon" :loading="isLoading" @click="edit">
        SAVE
      </b-button>
      <b-button v-else class="button btn-sm bg-maroon" :loading="isLoading" @click="add">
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
    baseValue: {
      type: Object,
      default: {}
    },
    isEdit: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isLoading: false,
      info: {
        chainId: '',
        tokenAddress: '',
        tokenName: '',
        tokenSymbol: 'CELL',
        decimals: 18,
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
    if (this.isEdit) {
      console.log('baseValue: ', this.baseValue)
      this.info = {...this.baseValue}
    }
  },
  methods: {
    ...mapActions(["addBidToken", "editBidToken"]),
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
          message: "Failed to add a token",
          type: "is-danger"
        });
      } finally {
        this.isLoading = false;
        this.$parent.close()
      }
    },

    async edit() {
      console.log('info: ', this.baseValue);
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
        await this.editBidToken({
         ...this.info,
         tokenID: this.baseValue.id
        })
        this.$buefy.toast.open({
          duration: 3000,
          message: "Successfully edited!",
          type: "is-success"
        });
      } catch (err) {
        console.log(err)
        this.$buefy.toast.open({
          duration: 3000,
          message: "Failed to edit the token",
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
</style>
