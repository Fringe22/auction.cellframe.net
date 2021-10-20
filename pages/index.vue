<template>
  <div class="cell-auction">
    <b-tabs :multiline="true" :expanded="true">
      <b-tab-item label="ACTIVE">
        <template v-if="activeAuction.maxRange != 0">
          <div class="auction-info">
            <div class="auction-status">
              <div>
                <div>Range</div>
                <div>{{activeAuction.maxRange}}</div>
              </div>
              <div>
                <div>TotalScore</div>
                <div>{{scoreFormatted(activeAuction.totalScore)}}</div>
              </div>
              <div>
                <div>Status</div>
                <div>{{auctionStatus}}</div>
              </div>
            </div>
            <div>
              <b-button v-if="!hasAppliedActive" type="is-primary" class="button btn-sm bg-maroon" @click="applyActive">APPLY</b-button>
            </div>
          </div>
          <b-table :bordered="true" :data="activeParticipants">
            <b-table-column field="lastscore" label="Last Score" v-slot="props">
              {{scoreFormatted(props.row.last_score)}}
            </b-table-column>
            <b-table-column field="bidder" label="Bidder" v-slot="props">
              {{start_and_end(props.row.bidder)}}
            </b-table-column>
            <b-table-column field="name" label="Project Name" v-slot="props">
              {{props.row.project_name}}
            </b-table-column>
            <b-table-column field="type" label="Crowdloan" v-slot="props">
              {{props.row.isCrowdloan ? 'YES' : 'NO'}}
            </b-table-column>
            <b-table-column field="leases" label="Leases" v-slot="props">
              {{props.row.st_rng}}-{{props.row.end_rng}}
            </b-table-column>
            <b-table-column field="totalValue" label="Score" v-slot="props">
              {{scoreFormatted(props.row.totalValue)}}
            </b-table-column>
            <b-table-column label="Action" v-slot="props" v-if="activeAuction.auctionState >= '2'">
              <div class="buttons">
                <b-button v-if="(props.row.owner != web3.address) && props.row.isCrowdloan == true" size="is-small" @click="bidToProject(props.row)">+BID</b-button>
                <b-button v-if="props.row.owner == web3.address && props.row.state == undefined" size="is-small" type="is-success" @click="bidToProject(props.row)">+BID</b-button>
                <b-tag v-if="props.row.state == 0" type="is-primary">Pending</b-tag>
                <b-tag v-if="props.row.state == 2" type="is-warning">Declined</b-tag>
                <b-tag v-if="props.row.state == 3" type="is-danger">Blocked</b-tag>
              </div>
            </b-table-column>
          </b-table>
        </template>
        <template v-else>
          No Auction
        </template>
      </b-tab-item>
      <b-tab-item label="LATEST">
        <template v-for="(auction, aindex) in passedAuctions">
          <b-table :bordered="true" :data="auction" :key="aindex">
            <b-table-column field="name" label="Project Name" v-slot="props">
              {{props.row.project_name}}
            </b-table-column>
            <b-table-column field="type" label="Crowdloan" v-slot="props">
              {{props.row.isCrowdloan ? 'YES' : 'NO'}}
            </b-table-column>
            <b-table-column field="leases" label="Leases" v-slot="props">
              {{props.row.st_rng}}-{{props.row.end_rng}}
            </b-table-column>
            <b-table-column field="totalValue" label="Score" v-slot="props">
              {{scoreFormatted(props.row.totalValue)}}
            </b-table-column>
            <b-table-column label="Owner" v-slot="props">
              {{start_and_end(props.row.owner)}}
            </b-table-column>
          </b-table>
        </template>
      </b-tab-item>
      <b-tab-item label="FUTURE">
        <template v-if="futureAuction.maxRange != 0">
          <div class="auction-info">
            <div class="auction-status">
              <div>
                <div>Range</div>
                <div>{{futureAuction.maxRange}}</div>
              </div>
            </div>
            <div>
              <b-button v-if="!hasAppliedFuture" type="is-primary" class="button btn-sm bg-maroon" @click="applyFuture">APPLY</b-button>
            </div>
          </div>
          <b-table :bordered="true" :data="futureParticipants">
            <b-table-column field="name" label="Project Name" v-slot="props">
              {{props.row.project_name}}
            </b-table-column>
            <b-table-column field="type" label="Crowdloan" v-slot="props">
              {{props.row.isCrowdloan ? 'YES' : 'NO'}}
            </b-table-column>
            <b-table-column field="leases" label="Leases" v-slot="props">
              {{props.row.st_rng}}-{{props.row.end_rng}}
            </b-table-column>
            <b-table-column field="owner" label="Owner" v-slot="props">
              {{start_and_end(props.row.owner)}}
            </b-table-column>
            <b-table-column label="state" v-slot="props">
              <b-tag v-if="props.row.state == 0" type="is-primary">Pending</b-tag>
              <b-tag v-if="props.row.state == 2" type="is-warning">Declined</b-tag>
              <b-tag v-if="props.row.state == 3" type="is-danger">Blocked</b-tag>
              <b-tag v-else type="is-success">Approved</b-tag>
            </b-table-column>
          </b-table>
        </template>
        <template v-else>
          No Auction
        </template>
      </b-tab-item>
      <b-tab-item label="WINNERS">
        <b-table :bordered="true" :data="winners">
          <b-table-column field="name" label="Project Name" v-slot="props">
            {{props.row.project_name}}
          </b-table-column>
          <b-table-column field="type" label="Crowdloan" v-slot="props">
            {{props.row.isCrowdloan ? 'YES' : 'NO'}}
          </b-table-column>
          <b-table-column field="leases" label="Leases" v-slot="props">
            {{props.row.st_rng}}-{{props.row.end_rng}}
          </b-table-column>
          <b-table-column field="totalValue" label="Score" v-slot="props">
            {{scoreFormatted(props.row.totalValue)}}
          </b-table-column>
          <b-table-column label="Owner" v-slot="props">
            {{start_and_end(props.row.owner)}}
          </b-table-column>
          </b-table>
      </b-tab-item>
    </b-tabs>
  </div>
</template>

<script>
//TODO: Project Detail View.
//TODO: Hide bid button for other users on private projects
import BigNumber from 'bignumber.js'
import { createNamespacedHelpers } from 'vuex'
const { mapActions, mapGetters } = createNamespacedHelpers('cell')
import ApplyModal from '../components/modals/ApplyModal.vue'
import BidModal from '../components/modals/BidModal.vue'
export default {
  data () {
    return {
      isLoading: false
    }
  },
  computed: {
    ...mapGetters([
      "web3",
      "initLoading",
      "activeAuction",
      "activeParticipants",
      "futureAuction",
      "futureParticipants",
      "celltoken",
      "passedAuctions",
      "winners"
    ]),
    auctionStatus() {
      switch(this.activeAuction.auctionState) {
        case '1':
          return 'PENDING...'
        case '2':
          return 'ON AUCTION'
        case '3':
          return 'FINISHED VOTING'
        default:
          return 'NO AUCTION'
      }
    },
    hasAppliedActive() {
      return this.activeParticipants.some(party => party.owner == this.web3.address)
    },
    hasAppliedFuture() {
      return this.futureParticipants.some(party => party.owner == this.web3.address)
    }
  },
  mounted () {
    this.$nextTick(() => {
      if (typeof localStorage.getItem("cellLoggedIn") !== 'object' && localStorage.getItem("cellLoggedIn") == 'true') {
        this.init(true)
      }
    })
    // TODO: Create timer to load data automatically
  },
  methods: {
    ...mapActions(['init']),
    start_and_end(str) {
      return str.substr(0, 6) + '...' + str.substr(str.length-4, str.length)
    },
    scoreFormatted(score) {
      return new BigNumber(score)
        .div(new BigNumber(10).pow(this.celltoken.decimals))
        .toFormat()
    },
    async applyActive() {
      try {
        this.isLoading = true
        this.$buefy.modal.open({
          parent: this,
          component: ApplyModal,
          customClass: '',
          trapFocus: true,
          fullScreen: true,
          props: {
            'maxRange': Number(this.activeAuction.maxRange)
          }
        })
      } catch (error) {
        this.$buefy.toast.open({
          duration: 3000,
          message: "Error occured!",
          type: "is-danger"
        });
        console.log(error);
      } finally {
        this.isLoading = false
      }
    },
    async bidToProject(participant) {
      try {
        this.isLoading = true
        this.$buefy.modal.open({
          parent: this,
          component: BidModal,
          customClass: '',
          trapFocus: true,
          hasModalCard: true,
          props: {
            projectName: participant.project_name,
            maxRange: Number(participant.end_rng),
            minRange: Number(participant.st_rng),
            address: participant.address
          }
        })
      } catch (error) {
        console.log(error)
      } finally {
        this.isLoading = false
      }
    },

    async applyFuture() {
      this.isLoading = true
      this.$buefy.modal.open({
        parent: this,
        component: ApplyModal,
        customClass: '',
        trapFocus: true,
        fullScreen: true,
        props: {
          'maxRange': Number(this.futureAuction.maxRange),
          'isActive': '1'
        }
      })
    },
  }
  
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style lang="sass" scoped>
@import "/assets/utilities/_component-variables.sass"

.cell-auction
  padding: $margin 0em
  @include size(100%, auto, 910px)
  @include flexbox(column, flex-start, center)

  background: #080025
  border: 6px solid #2D176A

  .auction-info
    @include flexbox(row, flex-start, space-between)
    +mobile
      @include flexbox(column, flex-start, flex-start)
    .auction-status
      @include flexbox(row, flex-start, space-between)
      max-width: 300px
      padding: 0px 10px
      width: 100%
</style>
