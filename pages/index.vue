<template>
  <div class="cell-auction">

    <b-tabs :multiline="true" :expanded="true" v-model="tabIndex">
      <b-tab-item label="Active" value="active">
        <template v-if="activeAuction.maxRange != 0">
          <div class="auction-info">
            <div class="auction-status">
              <div>
                <div><h6>Range</h6></div>
                <div style="margin-top:5px;">{{ activeAuction.maxRange }}</div>
              </div>
              <div>
                <div><h6>Total score</h6></div>
                <div style="margin-top:5px;">{{ scoreFormatted(activeAuction.totalScore) }}</div>
              </div>
              <div>
                <div><h6 style="margin-left:38px;">Status</h6></div>
                <div style="margin-top:5px;margin-left:38px;">{{ auctionStatus }}</div>
              </div>
            </div>
            <div class="auction-apply">
              <b-button v-if="isConnected && !hasAppliedActive" type="is-primary" class="button-apply"
              @click="showModal = true">APPLY</b-button>
            </div>
          </div>
          <b-table :bordered="true" :data="activeParticipants" ref="table" detailed detail-key="project_name"
            detail-transition="fade" :show-detail-icon="false">
            <b-table-column field="lastscore" label="Last Score" v-slot="props">
              {{ scoreFormatted(props.row.last_score) }}
            </b-table-column>
            <b-table-column field="bidder" label="Bidder" v-slot="props" class="columns">
              {{ start_and_end(props.row.bidder) }}
            </b-table-column>
            <b-table-column field="name" label="Project Name" v-slot="props">
              <a @click="props.toggleDetails(props.row)">
                {{ props.row.project_name }}
              </a>
            </b-table-column>
            <b-table-column field="type" label="Crowdloan" v-slot="props">
              {{ props.row.isCrowdloan ? 'YES' : 'NO' }}
            </b-table-column>
            <b-table-column field="leases" label="Leases" v-slot="props">
              {{ props.row.st_rng }}-{{ props.row.end_rng }}
            </b-table-column>
            <b-table-column field="totalValue" label="Score" v-slot="props">
              {{ scoreFormatted(props.row.totalValue) }}
            </b-table-column>
            <b-table-column label="Action" v-slot="props" v-if="isConnected && activeAuction.auctionState >= '2'">
              <div class="buttons">
                <b-button v-if="(props.row.owner != web3.address) && props.row.isCrowdloan == true" size="is-small"
                  @click="bidToProject(props.row)">+BID</b-button>
                <b-button v-if="props.row.owner == web3.address && props.row.state == undefined" size="is-small"
                  type="is-success" @click="bidToProject(props.row)">+BID</b-button>
                <b-tag v-if="props.row.state == 0" type="is-primary">Pending</b-tag>
                <b-tag v-if="props.row.state == 2" type="is-warning">Declined</b-tag>
                <b-tag v-if="props.row.state == 3" type="is-danger">Blocked</b-tag>
              </div>
            </b-table-column>

            <template #detail="props">
              <article class="media">
                <figure class="media-left">
                  <p class="image is-64x64">
                    <!-- <img src="/static/img/placeholder-128x128.png"> -->
                  </p>
                </figure>
                <div class="media-content">
                  <div class="content">
                    <strong>{{ props.row.project_name }}</strong> @ <small>{{ props.row.owner }}</small>
                    <template v-if="props.row.token_name">
                      <div>Token Name: <strong>{{ props.row.token_name }}</strong> </div>
                      <div>MAX Supply: <strong>{{ props.row.totalSupply }}</strong>
                        <span style="padding-left: 10px">Score Per Token: <strong>{{ props.row.mag }}</strong></span>
                      </div>
                    </template>
                    <div>URL: <a :href="props.row.uri" target="_blank">{{ props.row.uri }}</a></div>
                  </div>
                </div>
              </article>
            </template>
          </b-table>
        </template>
        <template v-else>
          No Auction
        </template>
      </b-tab-item>
      <b-tab-item label="Latest" value="latest">
        <template v-for="(auction, aindex) in passedAuctions">
          <b-table :bordered="true" :data="auction" :key="aindex">
            <b-table-column field="name" label="Project Name" v-slot="props">
              {{ props.row.project_name }}
            </b-table-column>
            <b-table-column field="type" label="Crowdloan" v-slot="props">
              {{ props.row.isCrowdloan ? 'YES' : 'NO' }}
            </b-table-column>
            <b-table-column field="leases" label="Leases" v-slot="props">
              {{ props.row.st_rng }}-{{ props.row.end_rng }}
            </b-table-column>
            <b-table-column field="totalValue" label="Score" v-slot="props">
              {{ scoreFormatted(props.row.totalValue) }}
            </b-table-column>
            <b-table-column label="Owner" v-slot="props">
              {{ start_and_end(props.row.owner) }}
            </b-table-column>
          </b-table>
        </template>
      </b-tab-item>
      <b-tab-item label="Future" value="future">
        <template v-if="futureAuction.maxRange != 0">
          <div class="auction-info">
            <div class="auction-status">
              <div>
                <div>Range</div>
                <div>{{ futureAuction.maxRange }}</div>
              </div>
            </div>
            <div>
              <b-button v-if="isConnected && !hasAppliedFuture" type="is-primary" class="button btn-sm bg-maroon"
                @click="applyFuture">APPLY</b-button>
            </div>
          </div>
          <b-table :bordered="true" :data="futureParticipants">
            <b-table-column field="name" label="Project Name" v-slot="props">
              {{ props.row.project_name }}
            </b-table-column>
            <b-table-column field="type" label="Crowdloan" v-slot="props">
              {{ props.row.isCrowdloan ? 'YES' : 'NO' }}
            </b-table-column>
            <b-table-column field="leases" label="Leases" v-slot="props">
              {{ props.row.st_rng }}-{{ props.row.end_rng }}
            </b-table-column>
            <b-table-column field="owner" label="Owner" v-slot="props">
              {{ start_and_end(props.row.owner) }}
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
      <b-tab-item label="Winners" value="winners">
        <b-table :bordered="true" :data="winners">
          <b-table-column field="name" label="Project Name" v-slot="props">
            {{ props.row.project_name }}
          </b-table-column>
          <b-table-column field="type" label="Crowdloan" v-slot="props">
            {{ props.row.isCrowdloan ? 'YES' : 'NO' }}
          </b-table-column>
          <b-table-column field="leases" label="Leases" v-slot="props">
            {{ props.row.st_rng }}-{{ props.row.end_rng }}
          </b-table-column>
          <b-table-column field="totalValue" label="Score" v-slot="props">
            {{ scoreFormatted(props.row.totalValue) }}
          </b-table-column>
          <b-table-column label="Owner" v-slot="props">
            {{ start_and_end(props.row.owner) }}
          </b-table-column>
        </b-table>
      </b-tab-item>
    </b-tabs>
    <modal v-if="showModal" @close="showModal = false">
      <template v-slot:header>
        <div class="Apply-Modal-Header">
          <div class="Apply-Title"><span>Apply</span></div>
          <div><a href="#" @click="showModal = false" class="Exit-Modal">×</a></div>
        </div>
      </template>
      
      <template v-slot:footer>
        
      </template>
    </modal>
  </div>
</template>

<script>
import BigNumber from 'bignumber.js'
import { createNamespacedHelpers } from 'vuex'
const { mapActions, mapGetters } = createNamespacedHelpers('cell')
import ApplyModal from '../components/modals/ApplyModal.vue'
import BidModal from '../components/modals/BidModal.vue'
import Modal from '../components/modals/ModalApply.vue';
export default {
  components: {
    Modal
  },
  data() {
    return {
      isLoading: false,
      tabIndex: 'active',
      showModal: false
    }
  },
  computed: {
    ...mapGetters([
      "web3",
      "initLoading",
      "isConnected",
      "activeAuction",
      "activeParticipants",
      "futureAuction",
      "futureParticipants",
      "celltoken",
      "passedAuctions",
      "winners"
    ]),
    auctionStatus() {
      switch (this.activeAuction.auctionState) {
        case '1':
          return 'Pending...'
        case '2':
          return 'On auction'
        case '3':
          return 'Finished voting'
        default:
          return 'No auction'
      }
    },
    hasAppliedActive() {
      return this.activeParticipants.some(party => party.owner == this.web3.address)
    },
    hasAppliedFuture() {
      return this.futureParticipants.some(party => party.owner == this.web3.address)
    }
  },
  mounted() {
    this.$nextTick(() => {
      if (typeof localStorage.getItem("cellLoggedIn") !== 'object' && localStorage.getItem("cellLoggedIn") == 'true') {
        this.init(true)
      } else {
        this.initWithoutWallet()
      }
    })
    setInterval(() => {
      this.updateData()
    }, 10000)
  },
  methods: {
    ...mapActions([
      'init',
      'initWithoutWallet',
      'getCellInfo',
      'getActiveAuctionInfo',
      'getFutureAuctionInfo',
      'getActiveParticipants',
      'getFutureParticipants',
      'getPassedAuctions',
      'getWinners'
    ]),
    start_and_end(str) {
      return str.substr(0, 6) + '...' + str.substr(str.length - 4, str.length)
    },
    scoreFormatted(score) {
      return new BigNumber(score)
        .div(new BigNumber(10).pow(this.celltoken.decimals))
        .toFormat()
    },
    updateData() {
      if (this.tabIndex == 'active') {
        console.log('updating active')
        this.getActiveAuctionInfo()
        this.getActiveParticipants()
      } else if (this.tabIndex == 'latest') {
        console.log('updating latest')
        this.getPassedAuctions()
      } else if (this.tabIndex == 'future') {
        console.log('updating future')
        this.getFutureAuctionInfo()
        this.getFutureParticipants()
      } else {
        console.log('updating winners')
        this.getWinners()
      }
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
    }
  }

}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style lang="sass" scoped>
@import "/assets/utilities/_component-variables.sass"
@import url('https://fonts.googleapis.com/css2?family=Blinker&display=swap')


.cell-auction
  @include size(100%, auto, 1158px)
  @include flexbox(column, flex-start, center)
  margin: 134px auto 32px
  padding: 0
  
  background-color: #2A252B
  border-radius: 16px
  border: 1px solid #484349
  
  box-shadow: 0 1em 2em -.9em rgba(0,0,0,.7)
  overflow: hidden




  +mobile

  .auction-info
    @include flexbox(row, center, space-between)
    padding: 0.5em 1.49em
    max-width: 96%
    min-height: 90px
    margin: 0px auto
    background: #2A252B
    border: 1px solid #484349
    border-radius: 16px

    +mobile
      @include flexbox(column, center, space-between)
      width: 100%
      max-width: 500px
      margin-left: auto
      margin-right: auto
      button
        width: 100%
    .auction-status
      @include flexbox(row, flex-start)
      width: 100%
      max-width: 500px
      gap: 88px
      +mobile
        @include flexbox(row, flex-start, space-between)
        margin-bottom: 8px
        gap: 16px
    .auction-apply
      +mobile
        width: 100%


.button-apply
  display: flex
  flex-direction: row
  justify-content: center
  align-items: center
  padding: 9px 24px
  gap: 10px


  width: 160px
  height: 48px

  background: linear-gradient(180deg, #B3A3FF -10.94%, #A263FF 110.94%)
  border-radius: 10px

  
.button-bid
  display: flex
  flex-direction: row
  justify-content: center
  align-items: center
  padding: 9px 24px
  gap: 10px
  width: 79px
  height: 32px
  right: 24px
  top: 16px
  
  background: linear-gradient(180deg, #B3A3FF -10.94%, #A263FF 110.94%)
  border-radius: 10px

.Apply-Modal-Header
  @include flexbox(row, center, space-between)
  height: 56px
  width: 100%
  border-bottom: 1px solid #484349
  .Apply-Title
    padding-left: 24px
    font-family: 'Blinker'
    font-style: normal
    font-weight: 600
    font-size: 20px
    line-height: 28px
    color: #F9F9F9
  
  .Exit-Modal
    margin-right: 24px
    margin-bottom: 10px
    font-size: 26px
    font-weight: 200
    font-style: normal
    color: #F9F9F9
    
</style>
