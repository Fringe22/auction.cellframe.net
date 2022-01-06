<template>
  <div class="cell-auction">
    <b-tabs :multiline="true" :expanded="true" v-model="tabIndex">
      <b-tab-item label="ACTIVE" value="active">
        <template>
          <div class="auction-info">
            <div class="auction-status">
              <div>
                <div>Range</div>
                <div>{{activeAuctionAdmin.maxRange}}</div>
              </div>
              <div>
                <div>Status</div>
                <div>{{auctionStatus}}</div>
              </div>
            </div>
            <div>
              <b-button v-if="activeAuctionAdmin.auctionState == '0'" type="is-success" @click="createActive">CREATE</b-button>
              <b-button v-if="activeAuctionAdmin.auctionState == '1'" type="is-success" @click="start">START</b-button>
              <b-button v-if="activeAuctionAdmin.auctionState == '2'" type="is-success" @click="finish">FINISH</b-button>
              <b-button v-if="activeAuctionAdmin.auctionState == '3'" type="is-success" @click="selectWinner">SELECT WINNER</b-button>
              <b-button v-if="activeAuctionAdmin.auctionState == '2' || activeAuctionAdmin.auctionState == '1'" type="is-primary" class="button btn-sm bg-maroon" @click="addParticipant(true)">ADD</b-button>
            </div>
          </div>
          <b-table :bordered="true" :data="activeAuctionAdmin.applicants">
            <b-table-column field="name" label="Project Name" v-slot="props">
              {{props.row.projectName}}
            </b-table-column>
            <b-table-column field="type" label="Crowdloan" v-slot="props">
              {{props.row.crowdloan ? 'YES' : 'NO'}}
            </b-table-column>
            <b-table-column field="leases" label="Leases" v-slot="props">
              {{props.row.st_range}}-{{props.row.end_range}}
            </b-table-column>
            <b-table-column field="owner" label="Owner" v-slot="props">
              {{start_and_end(props.row.owner)}}
            </b-table-column>
            <b-table-column label="Status" v-slot="props">
              <b-tag v-if="props.row.projectState == 0" type="is-primary">Pending</b-tag>
              <b-tag v-if="props.row.projectState == 1" type="is-success">Approved</b-tag>
              <b-tag v-if="props.row.projectState == 2" type="is-warning">Declined</b-tag>
              <b-tag v-if="props.row.projectState == 3" type="is-danger">Blocked</b-tag>
            </b-table-column>
            <b-table-column label="Action" v-slot="props">
              <b-button v-if="props.row.projectState == 1" size="is-small" @click="blockConfirm(0, props.row)">Block</b-button>
              <template v-if="props.row.projectState == 0">
                <b-button size="is-small" type="is-primary" @click="approveConfirm(props.row)">APPROVE</b-button>
                <b-button size="is-small" type="is-warning" @click="declineConfirm(props.row)">DECLINE</b-button>
              </template>
            </b-table-column>
          </b-table>
        </template>
      </b-tab-item>
      <b-tab-item label="FUTURE" value="future">
        <template>
          <div class="auction-info">
            <div class="auction-status">
              <div>
                <div>Range</div>
                <div>{{futureAuctionAdmin.maxRange}}</div>
              </div>
              <div>
                <div>MinimalCostPrice</div>
                <div>{{futureAuctionAdmin.minScore}}</div>
              </div>
            </div>
            <div>
              <b-button v-if="futureAuctionAdmin.auctionState == '0'" type="is-success" @click="createFuture">CREATE</b-button>
              <b-button v-if="futureAuctionAdmin.auctionState == '1'" type="is-primary" class="button btn-sm bg-maroon" @click="addParticipant(false)">ADD</b-button>
            </div>
          </div>
          <b-table :bordered="true" :data="futureAuctionAdmin.project">
            <b-table-column field="name" label="Project Name" v-slot="props">
              {{props.row.projectName}}
            </b-table-column>
            <b-table-column field="type" label="Crowdloan" v-slot="props">
              {{props.row.crowdloan ? 'YES' : 'NO'}}
            </b-table-column>
            <b-table-column field="leases" label="Leases" v-slot="props">
              {{props.row.st_range}}-{{props.row.end_range}}
            </b-table-column>
            <b-table-column field="owner" label="Owner" v-slot="props">
              {{start_and_end(props.row.owner)}}
            </b-table-column>
            <b-table-column label="Status" v-slot="props">
              <b-tag v-if="props.row.projectState == 0" type="is-primary">Pending</b-tag>
              <b-tag v-if="props.row.projectState == 1" type="is-success">Approved</b-tag>
              <b-tag v-if="props.row.projectState == 2" type="is-warning">Declined</b-tag>
              <b-tag v-if="props.row.projectState == 3" type="is-danger">Blocked</b-tag>
            </b-table-column>
            <b-table-column label="Action" v-slot="props">
              <b-button v-if="props.row.projectState == 1" size="is-small" @click="blockConfirm(1, props.row)">Block</b-button>
              <template v-if="props.row.projectState == 0">
                <b-button size="is-small" type="is-primary" @click="approveConfirm(props.row)">APPROVE</b-button>
                <b-button size="is-small" type="is-warning" @click="declineConfirm(props.row)">DECLINE</b-button>
              </template>
            </b-table-column>
          </b-table>
        </template>
      </b-tab-item>
      <b-tab-item label="TOKENS" value="token">
        <div class="auction-info">
          <div class="auction-apply">
            <b-button
              type="is-success"
              class="button btn-sm bg-maroon"
              @click="addBidToken"
              >ADD</b-button
            >
          </div>
        </div>
        
        <b-table
          :bordered="true"
          :data="bidTokens"
          ref="table"
        >
          <b-table-column field="lastscore" label="Chain" v-slot="props">
            {{chainName(props.row.chainId)}}
          </b-table-column>
          <b-table-column field="bidder" label="Address" v-slot="props">
            {{start_and_end(props.row.tokenAddress)}}
          </b-table-column>
          <b-table-column field="name" label="Name" v-slot="props">
              {{props.row.tokenName}}
          </b-table-column>
          <!-- <b-table-column field="type" label="Symbol" v-slot="props">
            {{props.row.symbol}}
          </b-table-column>
          <b-table-column field="leases" label="Decimals" v-slot="props">
            {{props.row.decimals}}
          </b-table-column> -->
          <b-table-column field="totalValue" label="Score" v-slot="props">
            {{props.row.score}}
          </b-table-column>
          <b-table-column field="totalValue" label="Type" v-slot="props">
            {{props.row.tokenType}}
          </b-table-column>
          <b-table-column field="totalValue" label="Age Rank" v-slot="props">
            {{props.row.ageRank}}
          </b-table-column>
          <b-table-column
            label="Action"
            v-slot="props"
          >
            <div class="buttons">
              <b-button
                size="is-small"
                type="is-warning"
                @click="editBidToken(props.row)"
                >EDIT</b-button
              >
              <b-button
                size="is-small"
                @click="_removeBidToken(props.row)"
                >REMOVE</b-button
              >
            </div>
          </b-table-column>
        </b-table>
      </b-tab-item>
    </b-tabs>

    <b-modal
      v-model="isBlockModalActive"
      :has-modal-card="true"
    >
      <div class="card">
        <div class="card-content">
         <div>Return Fund?</div>
          <b-button size="is-small" type="is-success" @click="block(isActive, currentApp.owner, true)">YES</b-button>
          <b-button size="is-small" type="is-info" @click="block(isActive, currentApp.owner, false)">NO</b-button>
        </div>
      </div>
    </b-modal>
  </div>
</template>

<script>
//TODO: Restrict users. Only owner can access this page.
import BigNumber from 'bignumber.js'
import { createNamespacedHelpers } from 'vuex'
const { mapActions, mapGetters } = createNamespacedHelpers('cell')
import AddModal from '../components/modals/AddModal.vue'
import AddTokenModal from "../components/modals/AddTokenModal.vue";
import CreateAuctionModal from '../components/modals/CreateAuctionModal.vue'
export default {
  data () {
    return {
      isLoading: false,
      isBlockModalActive: false,
      isActive: 0,
      currentApp: {},
      tabIndex: 'active'
    }
  },
  computed: {
    ...mapGetters([
      "activeAuctionAdmin",
      "futureAuctionAdmin",
      "bidTokens",
      "availableNetworks"
    ]),
    auctionStatus() {
      switch(this.activeAuctionAdmin.auctionState) {
        case 1:
          return 'PENDING...'
        case 2:
          return 'ON AUCTION'
        case 3:
          return 'FINISHED VOTING'
        default:
          return 'NO AUCTION'
      }
    }
  },

  mounted () {
    this.$nextTick(() => {
      if (typeof localStorage.getItem("cellLoggedIn") !== 'object' && localStorage.getItem("cellLoggedIn") == 'true') {
        this.init(true)
      }
    })
    this.getActiveAuctionAdmin();
    this.getFutureAuctionAdmin();
    this.getBidTokens();
    setInterval(() => {
      this.updateData()
    }, 10000)
  },
  methods: {
    ...mapActions(['init', 'approveProject', 'declineProject', 'blockProject', 'startAuction', 'finishAuction',
                    'selectWinnerAuction',
      'getActiveAuctionAdmin',
      'getFutureAuctionAdmin', 'getBidTokens', 'deleteBidToken']),
    start_and_end(str) {
      return str.substr(0, 6) + '...' + str.substr(str.length-4, str.length)
    },
    scoreFormatted(score) {
      return new BigNumber(score)
        .div(new BigNumber(10).pow(this.celltoken.decimals))
        .toFormat()
    },
    chainName(chainId) {
      return this.availableNetworks.find((n) => n.chain_id === chainId).short_name;
    },
    updateData() {
      if (this.tabIndex == 'active') {
        console.log('updating admin active')
        this.getActiveAuctionAdmin()
      } else if (this.tabIndex == 'future') {
        console.log('updating admin future')
        this.getFutureAuctionAdmin()
      } else if (this.tabIndex == 'token') {
        console.log('updating token')
        this.getBidTokens()
      }
    },
    async addParticipant(isActive) {
      try {
        this.isLoading = true
        this.$buefy.modal.open({
          parent: this,
          component: AddModal,
          customClass: '',
          trapFocus: true,
          fullScreen: true,
          props: {
            'maxRange': Number(this.activeAuctionAdmin.maxRange),
            'auctionID': isActive ? this.activeAuctionAdmin.id : this.futureAuctionAdmin.id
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

    approveConfirm(app) {
      this.$buefy.dialog.confirm({
        message: `<span style="color: black">Approve ${app.projectName}(${app.id})?</span>`,
        title: 'Approve',
        onConfirm: () => this.approve(app.id)
      })
    },

    declineConfirm(app) {
      this.$buefy.dialog.confirm({
        message:  `<span style="color: black">Decline ${app.projectName}?</span>`,
        title: 'Decline',
        type: 'is-warning',
        onConfirm: () => this.decline(app.id)
      })
    },

    blockConfirm(isActive, app) {
      this.$buefy.dialog.confirm({
        message:  `<span style="color: black">Block ${app.project_name}?</span>`,
        title: 'Block',
        type: 'is-danger',
        onConfirm: () => {this.isBlockModalActive = true, this.currentApp = app, this.isActive = isActive}
      })
    },

    async approve(projectID) {
      try {
        this.isLoading = true
        await this.approveProject({acitve: this.activeAuctionAdmin.activeState, projectID})
        this.$buefy.toast.open({
          duration: 2000,
          message: "Approved successfully",
          type: "is-success"
        });
      } catch (error) {
        console.log(error)
        this.$buefy.toast.open({
          duration: 2000,
          message: "Approve failed",
          type: "is-danger"
        });
      } finally {
        this.isLoading = false
      }
    },

    async decline(projectID) {
      try {
        this.isLoading = true
        await this.declineProject({acitve: this.activeAuctionAdmin.activeState, projectID})
        this.$buefy.toast.open({
          duration: 2000,
          message: "Declined successfully",
          type: "is-success"
        });
      } catch (error) {
        console.log(error)
        this.$buefy.toast.open({
          duration: 2000,
          message: "Decline failed",
          type: "is-danger"
        });
      } finally {
        this.isLoading = false
      }
    },

    async block(isActive, applicant, returnFund) {
      try {
        this.isLoading = true
        await this.blockProject({isActive, applicant, returnFund})
        this.$buefy.toast.open({
          duration: 2000,
          message: "Blocked successfully",
          type: "is-success"
        });
      } catch (error) {
        console.log(error)
        this.$buefy.toast.open({
          duration: 2000,
          message: "Block failed",
          type: "is-danger"
        });
      } finally {
        this.isLoading = false
      }
    },

    async createActive() {
      this.$buefy.modal.open({
        parent: this,
        component: CreateAuctionModal,
        customClass: '',
        trapFocus: true,
        hasModalCard: true,
        props: {
          isActive: true
        }
      })
    },

    async start() {
      try {
        this.isLoading = true
        await this.startAuction()
        this.$buefy.toast.open({
          duration: 2000,
          message: "Start Auction Successed",
          type: "is-success"
        })
      } catch (error) {
        console.log(error)
        this.$buefy.toast.open({
          duration: 2000,
          message: "Start Auction Failed",
          type: "is-danger"
        })
      } finally {
        this.isLoading = false
      }
    },

    async finish() {
      try {
        this.isLoading = true
        await this.finishAuction()
        this.$buefy.toast.open({
          duration: 2000,
          message: "Finish Auction Successed",
          type: "is-success"
        })
      } catch (error) {
        console.log(error)
        this.$buefy.toast.open({
          duration: 2000,
          message: "Finish Auction Failed",
          type: "is-danger"
        })
      } finally {
        this.isLoading = false
      }
    },

    async selectWinner() {
      try {
        this.isLoading = true
        await this.selectWinnerAuction()
        this.$buefy.toast.open({
          duration: 2000,
          message: "SelectWinner Successed",
          type: "is-success"
        })
      } catch (error) {
        console.log(error)
        this.$buefy.toast.open({
          duration: 2000,
          message: "Start Auction Failed",
          type: "is-danger"
        })
      } finally {
        this.isLoading = false
      }
    },

    async createFuture() {
      this.$buefy.modal.open({
        parent: this,
        component: CreateAuctionModal,
        customClass: '',
        trapFocus: true,
        hasModalCard: true,
        props: {
          isActive: false
        }
      })
    },

    async addBidToken() {
      try {
        this.isLoading = true;
        this.$buefy.modal.open({
          parent: this,
          component: AddTokenModal,
          customClass: "",
          trapFocus: true,
          fullScreen: true,
          props: {
            baseValue: {}
          }
        });
      } catch (error) {
        this.$buefy.toast.open({
          duration: 3000,
          message: "Error occured!",
          type: "is-danger",
        });
        console.log(error);
      } finally {
        this.isLoading = false;
      }
    },

    async editBidToken(row) {
      try {
        this.isLoading = true;
        this.$buefy.modal.open({
          parent: this,
          component: AddTokenModal,
          customClass: "",
          trapFocus: true,
          fullScreen: true,
          props: {
            baseValue: row,
            isEdit: true
          }
        });
      } catch (error) {
        this.$buefy.toast.open({
          duration: 3000,
          message: "Error occured!",
          type: "is-danger",
        });
        console.log(error);
      } finally {
        this.isLoading = false;
      }
    },

    async _removeBidToken(row) {
      this.$buefy.dialog.confirm({
        message: `<span style="color: black">Remove ${row.tokenName}(${row.tokenAddress})?</span>`,
        title: 'Remove',
        onConfirm: () => this.deleteBidToken(row.id)
      })
    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style lang="sass" scoped>
@import "/assets/utilities/_component-variables.sass"

.cell-auction
  padding: 0
  @include size(100%, auto, 950px)
  @include flexbox(column, flex-start, center)

  border-radius: 3px
  box-shadow: 0 1em 2em -.9em rgba(0,0,0,.7)
  overflow: hidden
  +mobile

  .auction-info
    @include flexbox(row, center, space-between)
    padding: 0.5em 0.75em
    background-color: rgba(255, 255, 255, 0.05)
    border-radius: 4px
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
      gap: 32px
      +mobile
        @include flexbox(row, flex-start, space-between)
        margin-bottom: 8px
        gap: 16px
    .auction-apply
      +mobile
        width: 100%
</style>
