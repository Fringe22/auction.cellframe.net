<template>
  <div>
    <section class="accordion">
      <section class="accordion-tabs">
        <button
          class="accordion-tab"
          :class="[current === 0 ? 'accordion-active' : '']"
          data-actab-group="0"
          data-actab-id="0"
          v-on:click="onChangeTab(0)"
        >
          Active
        </button>
        <button
          class="accordion-tab"
          :class="[current === 1 ? 'accordion-active' : '']"
          data-actab-group="0"
          data-actab-id="2"
          v-on:click="onChangeTab(1)"
        >
          Future
        </button>
      </section>
      <section class="accordion-content">
        <article
          class="accordion-item"
          :class="[current === 0 ? 'accordion-active' : '']"
          data-actab-group="0"
          data-actab-id="0"
          v-on:click="onChangeTab(0)"
        >
          <div class="accordion-item__label">
            <h4 class="accordion-item__title">Active</h4>
          </div>

          <div class="accordion-item__container">
            <div class="auction-info full-width align-right flex-container">
              <div v-if="this.activeAuction.auctionState == 0" class="add-bid flex-item bid-button">
                <div class="bid pk-bid" @click="showCreateAuctionModal()">
                  <a>Create</a>
                </div>
              </div>
              <div v-else-if="this.activeAuction.auctionState == 1" class="add-bid flex-item bid-button">
                <div class="bid pk-bid" @click="startAuction()">
                  <a>Start</a>
                </div>
              </div>
              <div v-else-if="this.activeAuction.auctionState == 2" class="add-bid flex-item bid-button">
                <div class="bid pk-bid" @click="endAuction()">
                  <a>End</a>
                </div>
              </div>
              <div v-else-if="this.activeAuction.auctionState == 3" class="add-bid flex-item bid-button">
                <div class="bid pk-bid" @click="selectWinner()">
                  <a>Select Winner</a>
                </div>
              </div>
              <div v-if="this.activeAuction.auctionState == 1 || this.activeAuction.auctionState == 2" class="add-bid flex-item bid-button">
                <div class="bid pk-bid" @click="showAddModal()">
                  <a>Add</a>
                </div>
              </div>
            </div>
            <div class="wrapper">
              <div v-if="this.activeAuction.auctionState == 0">
                No Auction
              </div>
              <div v-else class="table">
                <div class="row header">
                  <div class="cell">Project_name</div>
                  <div class="cell">CROWDLOAN</div>
                  <div class="cell">Leases</div>
                  <!-- <div class="cell">Manager</div> -->
                  <div class="cell">Action</div>
                </div>

                <div v-for="(app, index) in this.activeApplications" :key="index" class="row">
                  <div class="cell project_name" data-title="Project Name" @click="showDetailModal(index)">
                    {{app.project_name}}
                  </div>
                  <div class="cell crownloan" data-title="CROWDLOAN" @click="showDetailModal(index)">{{app.project_type ? 'YES' : 'NO'}}</div>
                  <div class="cell leases" data-title="Leases" @click="showDetailModal(index)">{{parseInt(app.range/10)}}-{{app.range%10}}</div>
                  <!-- <div class="cell manager" data-title="MANAGER" @click="showDetailModal(index)">{{ this.activeAuction ? this.activeAuction.applicants[index].substring(0,6)+'...'+this.activeAuction.applicants[index].substring(this.activeAuction.applicants[index].length-4,this.activeAuction.applicants[index].length) : '0'}}</div> -->
                  <!-- this.activeAuction.applicants[index].substring(0,6)+'...'+this.activeAuction.applicants[index].substring(this.activeAuction.applicants[index].length-4,this.activeAuction.applicants[index].length) -->
                  <div class="cell action" data-title="ACTION">
                    <div v-if="app.state == 1">
                      Approved
                      <div class="bid-button bid pk-bid" @click="showBlockModal(index)">
                        <a>Block</a>
                      </div>
                    </div>
                    <div v-else-if="app.state == 2">
                      Declined
                    </div>
                    <div v-else-if="app.state == 3">
                      Blocked
                    </div>
                    <div v-else>
                      <div class="success-button bid pk-bid" @click="setParticipantState(index,1)">
                        Approve
                      </div>
                      <div class="bid-button bid pk-bid" @click="setParticipantState(index,2)">
                        Decline
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
        <article
          class="accordion-item"
          :class="[current === 1 ? 'accordion-active' : '']"
          data-actab-group="0"
          data-actab-id="1"
          v-on:click="onChangeTab(1)"
        >
          <div class="accordion-item__container">
            <div class="auction-info full-width align-right flex-container">
              <div v-if="this.futureAuction.auctionState == 0" class="add-bid flex-item bid-button">
                <div class="bid pk-bid" @click="showCreateAuctionModal()">
                  <a>Create</a>
                </div>
              </div>
              <div v-if="this.futureAuction.auctionState == 1 || this.futureAuction.auctionState == 2" class="add-bid flex-item bid-button">
                <div class="bid pk-bid" @click="showAddModal()">
                  <a>Add</a>
                </div>
              </div>
            </div>
            <div class="wrapper">
              <div v-if="this.futureAuction.auctionState == 0">
                No Auction
              </div>
              <div v-else class="table">
                <div class="row header">
                  <div class="cell">Project_name</div>
                  <div class="cell">CROWDLOAN</div>
                  <div class="cell">Leases</div>
                  <!-- <div class="cell">Manager</div> -->
                  <div class="cell">Action</div>
                </div>

                <div v-for="(app, index) in this.futureApplications" :key="index" class="row">
                  <div class="cell project_name" data-title="Project Name" @click="showDetailModal(index)">
                    {{app.project_name}}
                  </div>
                  <div class="cell crownloan" data-title="CROWDLOAN" @click="showDetailModal(index)">{{app.project_type ? 'YES' : 'NO'}}</div>
                  <div class="cell leases" data-title="Leases" @click="showDetailModal(index)">{{app.start_range}}-{{app.end_range}}</div>
                  <!-- <div class="cell manager" data-title="MANAGER" @click="showDetailModal(index)">{{ this.activeAuction ? this.activeAuction.applicants[index].substring(0,6)+'...'+this.activeAuction.applicants[index].substring(this.activeAuction.applicants[index].length-4,this.activeAuction.applicants[index].length) : '0'}}</div> -->
                  <!-- this.activeAuction.applicants[index].substring(0,6)+'...'+this.activeAuction.applicants[index].substring(this.activeAuction.applicants[index].length-4,this.activeAuction.applicants[index].length) -->
                  <div class="cell action" data-title="ACTION">
                    <div v-if="app.state == 1">
                      Approved
                      <div class="bid-button bid pk-bid" @click="showBlockModal(index)">
                        <a>Block</a>
                      </div>
                    </div>
                    <div v-else-if="app.state == 2">
                      Declined
                    </div>
                    <div v-else-if="app.state == 3">
                      Blocked
                    </div>
                    <div v-else>
                      <div class="success-button bid pk-bid" @click="setParticipantState(index,1)">
                        Approve
                      </div>
                      <div class="bid-button bid pk-bid" @click="setParticipantState(index,2)">
                        Decline
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </section>
      <modal name="vote-modal" :width="300" :height="300">
        <div class="bid-modal">
          <h1 align="center">Contribute</h1>
          <div class="inner-div">
            <div style="margin-bottom: 10px;">
              <span>Range: </span>
              <input style="" type="number" min="1" max="8" v-model.number="st_rng" /> ~
              <input type="number" min="1" max="8" v-model.number="end_rng"/>
            </div>
            <div style="margin-bottom: 10px;">
              <span>Value: </span> <input v-model.number="amount" />
            </div>
            <div class="vote-button" @click="voteToProject()">BID</div>
          </div>
        </div>
      </modal>
      <modal name="add-modal" :width="300" :height="750">
        <div class="bid-modal">
          <h1 align="center">Add</h1>
          <div class="inner-div">
            <div style="margin-bottom: 10px;">
              <span>ProjectName: </span>
              <input v-model="projectName"  class="full-width" />
            </div>
            <div style="margin-bottom: 10px;">
              <span>CrowdLoan: </span>
              <select v-model="isCrowdedLoan" class="full-width">
                <option value=1>Yes</option>
                <option value=0>No</option>
              </select>
            </div>
            <div>
              <span>Range: </span>
            </div>
            <div style="margin-bottom: 10px; display:flex">
              <input type="number" min="1" max="8" v-model.number="applyStRng" style="flex-grow:1" /> ~
              <input type="number" min="1" max="8" v-model.number="applyEndRng" style="flex-grow:1"/>
            </div>
            <div style="margin-bottom: 10px;">
              <span>URL: </span> <input type="text" v-model="url" class="full-width"/>
            </div>
            <div style="margin-bottom: 10px;">
              <span>Address: </span>
              <textarea v-model="address" class="full-width"></textarea>
            </div>
            <!-- <div>
              <input type="checkbox" v-model="hasGovernance" style="font-size: large;" /> hasGovernance
            </div>
            <div>
              Token Name: <input v-model="token_name" class="full-width" style="font-size: large;" :disabled="!hasGovernance"/>
              MAX_SUPPLY: <input v-model.number="max_supply" type="number" class="full-width" style="font-size: large;" :disabled="!hasGovernance"/>
              MAX_REWARDS: <input v-model.number="max_reward" type="number" class="full-width" style="font-size: large;" :disabled="!hasGovernance"/>
              Token Per Score: <input v-model.number="mag" type="number" class="full-width" style="font-size: large;" :disabled="!hasGovernance"/>
            </div> -->
            <div class="vote-button" @click="addProject()">Apply</div>
          </div>
        </div>
      </modal>

      <modal name="create-auction-modal" :width="300" :height="270">
        <div class="bid-modal">
          <h1 align="center">Create Auction</h1>
          <div class="inner-div">
            <div style="margin-bottom: 10px;">
              <span>Max Range: </span>
              <input type="number" v-model="maxRange"  class="full-width" />
            </div>
            <div style="margin-bottom: 10px;">
              <span>Minimal Cost: </span>
              <input type="number" v-model="minimalCellSlotPrice"  class="full-width" />
            </div>
            <div v-if="this.current == 0" class="vote-button" @click="createActiveAuction()">OK</div>
            <div v-else class="vote-button" @click="createFutureAuction()">OK</div>
          </div>
        </div>
      </modal>

      <modal name="block-modal" :width="300" :height="200">
        <div class="bid-modal">
          <h1 align="center">Block</h1>
          <div class="inner-div">
            <div style="margin-bottom: 10px;">
              Return Fund?
            </div>
            <div class="full-width flex-container">
              <div class="success-button flex-item" style="" @click="blockProject(true)">Yes</div>
              <div class="bid-button flex-item" @click="blockProject(false)">No</div>
            </div>
          </div>
        </div>
      </modal>
      <modal name="detail-modal" :width="300" :height="330">
        <div class="bid-modal">
          <h1 align="center">Bid Details</h1>
          <div class="inner-div">
            <div style="margin-bottom: 10px;">
              <span>ProjectName: </span>
              {{projectName}}
            </div>
            <div style="margin-bottom: 10px;">
              <span>IsCrowdedLoan: </span>
              {{isCrowdedLoan}}
            </div>
            <div style="margin-bottom: 10px; display:flex">
              <span>Range: </span>
              {{st_rng}} {{end_rng}}
            </div>
            <div style="margin-bottom: 10px;">
              <span>Bio: </span>
              {{bio}}
            </div>
            <div style="margin-bottom: 30px;">
              <span>URL: </span>
              {{url}}
            </div>
            <div class="full-width flex-container">
              <div class="success-button flex-item" style="" @click="applyProject()">Approve</div>
              <div class="bid-button flex-item" @click="declineProject()">Decline</div>
            </div>
          </div>
        </div>
      </modal>
    </section>
  </div>
</template>

<script>
import Web3 from 'web3'
import Primary from '../../contracts/Primary.json'
import Participant from '../../contracts/Participant.json'

export default {
  name: 'AdminView',
  data: () => ({
    current: 0,
    web3Obj: new Web3(Web3.givenProvider || 'ws://localhost:8545'),
    contractObj: {},
    ethereum: window.ethereum,
    networkId: '1',
    account: '',
    partipants: [{
      last_score: 123,
      bidder: 'Rider',
      isCrowdloan: true,
      st_rng: 1,
      end_rng: 3,
      totalValue: 123,
      state: 0
    }, {
      last_score: 234,
      bidder: 'Elliot',
      isCrowdloan: false,
      st_rng: 6,
      end_rng: 10,
      totalValue: 234,
      state: 0
    }],
    st_rng: 1,
    end_rng: 1,
    amount: 0,
    cur_participant: '',
    projectName: '',
    isCrowdedLoan: 0,
    applyStRng: 1,
    applyEndRng: 1,
    bio: '',
    url: '',
    address: '',
    curbid: -1,
    activeAuction: {},
    activeApplications: [],
    futureAuction: {},
    futureApplications: [],
    maxRange: 8,
    minimalCellSlotPrice: 250000
  }),
  computed: {
    web3 () {
      return this.$store.state.web3
    },
    chainId () {
      if (this.$store.state.web3.isInjected === false) {
        return 1
      } else {
        return this.$store.state.myChainId
      }
    }
  },

  created () {
    console.log('created')
    if (window.ethereum) {
      this.web3Obj.eth.getAccounts().then(result => {
        this.account = result[0]
        console.log(this.account)
      })
      window.ethereum.on('chainChanged', networkId => {
        this.chainChanged(networkId)
      })
      window.ethereum.on('accountsChanged', async (accounts) => {
        this.account = accounts[0]
      })
    }

    this.web3Obj.eth.net.getId().then(result => {
      this.chainChanged(result)
    })
  },

  methods: {
    async getActiveAuction () {
      console.log('getActiveAuction')
      await this.contractObj.methods.getActiveAuction().call().then(async res => {
        this.activeAuction = res
        const promises = res.applicants.map(async address => {
          const res = await this.contractObj.methods.getApplication(0, address).call()
          return res
        })
        this.activeApplications = await Promise.all(promises)
        console.log(this.activeApplications)
        console.log(this.activeAuction)
      })
    },

    async getFutureAuction () {
      console.log('getFutureAuction')
      await this.contractObj.methods.getFutureAuction().call().then(async res => {
        this.futureAuction = res
        const promises = res.applicants.map(async address => {
          const res = await this.contractObj.methods.getApplication(1, address).call()
          return res
        })
        this.futureApplications = await Promise.all(promises)
        console.log(this.futureApplications)
        console.log(this.futureAuction)
      })
    },

    chainChanged (networkId) {
      this.networkId = networkId
      console.log('chainChanged - networkID: ', networkId)
      if (Number(networkId) === 3) {
        this.web3Obj = new Web3(Web3.givenProvider || 'ws://localhost:8545')
        this.contractAddr = Primary.deployedAddress
        this.contractObj = new this.web3Obj.eth.Contract(Primary.abi, this.contractAddr)
      } else {
        console.log('please change your network to ethereum mainnet')
      }
      this.getActiveAuction()
      this.getFutureAuction()
    },

    onChangeTab (index) {
      this.current = index
    },

    showBidModal (index) {
      this.st_rng = this.partipants[index].st_rng
      this.end_rng = this.partipants[index].end_rng
      this.amount = 10
      this.cur_participant = this.partipants[index].address
      this.$modal.show('vote-modal')
    },

    setParticipantState (index, state) {
      const applicant = this.current === 0 ? this.activeAuction.applicants[index] : this.futureAuction.applicants[index]
      if (state === 1) {
        this.contractObj.methods.approve(this.current, applicant).send({from: this.account}).then(res => {
          document.location.reload()
        })
      } else if (state === 2) {
        this.contractObj.methods.decline(this.current, applicant).send({from: this.account}).then(res => {
          document.location.reload()
        })
      }
    },

    showDetailModal () {
      this.projectName = 'prName'
      this.isCrowdedLoan = 'true'
      this.applyStRng = 'start'
      this.applyEndRng = 'end'
      this.bio = 'bio'
      this.url = 'url'
      this.value = 0
      this.$modal.show('detail-modal')
      console.log('showing appy modal')
    },

    showAddModal () {
      this.projectName = ''
      this.isCrowdedLoan = 0
      this.applyStRng = 1
      this.applyEndRng = 8
      this.value = 0
      this.address = ''
      this.$modal.show('add-modal')
    },

    showBlockModal (index) {
      console.log('curernt index:', index)
      this.curbid = index
      this.$modal.show('block-modal')
    },

    showCreateAuctionModal () {
      this.$modal.show('create-auction-modal')
    },

    addProject () {
      console.log('Adding project', this.projectName, this.isCrowdedLoan, this.applyStRng, this.applyEndRng, this.url, this.bio, this.address)
      this.contractObj.methods.createApprovedParticipant(this.current, this.address, this.projectName, this.isCrowdedLoan, this.applyStRng, this.applyEndRng, this.url, this.bio).send({from: this.account}).then(res => {
        console.log(res)
        document.location.reload()
      })
      this.$modal.hide('add-modal')
    },

    applyProject () {
      console.log('Applying project', this.projectName, this.isCrowdedLoan, this.applyStRng, this.applyEndRng, this.bio, this.url, this.current)
      this.$modal.hide('detail-modal')
    },

    createActiveAuction () {
      console.log('creating active auction', this.maxRange, this.minimalCellSlotPrice)
      this.contractObj.methods.createActiveAuction(this.maxRange, this.minimalCellSlotPrice).send({from: this.account}).then(res => {
        document.location.reload()
      })
    },

    declineProject () {
      console.log('Declinig project', this.projectName, this.isCrowdedLoan, this.applyStRng, this.applyEndRng, this.bio, this.url, this.current)
      this.$modal.hide('detail-modal')
    },

    blockProject (flag) {
      console.log('blocking', this.curbid, flag)
      const applicant = this.activeAuction.applicants[this.curbid]
      this.contractObj.methods.blockParticipant(this.current, applicant, flag).send({ from: this.account }).then(res => {
        document.location.reload()
      })
      this.$modal.hide('block-modal')
    },

    createFutureAuction () {
      console.log('creating future auction')
      this.contractObj.methods.createFutureAuction(this.maxRange, this.minimalCellSlotPrice).send({from: this.account}).then(res => {
        document.location.reload()
      })
    },

    startAuction () {
      console.log('starting auction')
      const now = parseInt(Date.now() / 1000)
      this.contractObj.methods.startAuction(now, now + 2 * 24 * 60 * 60).send({ from: this.account }).then(res => {
        document.location.reload()
      })
    },

    endAuction () {
      console.log('ending auction')
      const now = parseInt(Date.now() / 1000)
      this.contractObj.methods.finishVoting(now).send({ from: this.account }).then(res => {
        console.log(res)
        document.location.reload()
      })
    },

    selectWinner () {
      console.log('selecting winner')
      this.contractObj.methods.selectWinner().send({ from: this.account }).then(res => {
        console.log(res)
        document.location.reload()
      })
    },

    async voteToProject () {
      const partContractObj = new this.web3Obj.eth.Contract(Participant.abi, this.cur_participant)
      await partContractObj.methods.vote(this.st_rng, this.end_rng).send({from: this.account, value: Web3.utils.toWei(`${this.amount}`, 'ether')}).then(res => {
        console.log(res)
        document.location.reload()
      })
      this.$modal.hide('vote-modal')
    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
html {
  background: radial-gradient(circle, #65113f -115%, #070024 100%);
}

body {
  font-family: blinker, sans-serif;
  overflow-x: hidden;
}

a {
  cursor: pointer;
  text-decoration: none;
}

.pk {
  display: block;
}
.mobile2 {
  display: none;
}

.bid-modal {
  background: #080025;
  border: 6px solid #2d176a;
  height: 100%;
  width: 100%;
}

.inner-div {
  font-size: 20px;
  padding: 20px;
}

.vote-button {
  background-color: #ea004f;
  border-radius: 3px;
  text-align: center;
  /* display: inline-block; */
  margin-top: 10px;
  cursor: pointer;
  color: #fff;
  font-size: 25px;
  padding: 3px 5px;
  text-decoration: none;
  -webkit-transition: all 0.3s ease;
  -moz-transition: all 0.3s ease;
  -ms-transition: all 0.3s ease;
  -o-transition: all 0.3s ease;
  transition: all 0.3s ease;
  text-transform: uppercase;
}

/* HEADER */

.buttons:last-child {
  margin-bottom: -0.5rem;
}
.buttons {
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -webkit-box-pack: start;
  -ms-flex-pack: start;
  justify-content: flex-start;
}
.buttons .button {
  margin-bottom: 0.5rem;
}

.button {
  font-family: blinker, sans-serif;
  position: relative;
  padding: 0 24px;
  min-height: 50px;
  font-size: 1.1em;
  border: 0;
  color: #fff;
  background: #ea004f;
  cursor: pointer;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  text-align: center;
  white-space: nowrap;
}

.button:hover {
  background: #ce1c58;
}

@media screen and (max-width: 568px) {
  .button {
    min-height: 38px;
  }
}
#headersID {
  transition: all 1s ease;
}

.flex {
  display: flex;
}

.app-header {
  padding: 16px 32px 16px 36px;
  margin: 0;
  width: 100%;
  top: 0;
  left: 0;
  z-index: 1;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  max-width: -webkit-fill-available;
}

.content {
  max-width: 900px;
  margin: auto;
  padding: 7em 0;
}
a.auction-tab {
  width: 100px;
  background-color: #2d176a;
  display: inline-block;
  color: #fff;
  font-weight: 500;
  text-decoration: none;
  user-select: none;
  padding: 15px 28px;
  outline: none;
  border-radius: 3px 3px 0 0;
  justify-content: right;
  text-align: center;
  -webkit-transition: all 0.3s ease;
  -moz-transition: all 0.3s ease;
  -ms-transition: all 0.3s ease;
  -o-transition: all 0.3s ease;
  transition: all 0.3s ease;
  margin-right: 5px;
}
a.tab:hover {
  background: #ff0057;
}
a.tab:active {
  background: #ea004f;
  color: #fff;
}

a.active {
  background-color: #d51f5d;
}
a.button1 {
  background-color: #ea004f;
  color: #fff;
}
.white-area {
  background-color: white;
  border-top: 3px solid #ea004f;
  padding-bottom: 5em;
}

.applicants {
  display: flex;
  flex-direction: column;
}
.width {
  max-width: 1300px;
  margin-top: 70px;
  margin-right: auto;
  margin-left: auto;
}
.auction-info {
  display: flex;
  padding: 2em;
  justify-content: space-between;
}

.info {
  display: flex;
  width: 100%;
  max-width: 300px;
  justify-content: space-between;
}

.bottom-text {
  margin-top: 15px;

  font-weight: 500;
  font-size: 1.25rem;
}
table {
  margin-left: auto;
  margin-right: auto;
  margin-top: 50px;
  max-width: 95%;
}

table.iksweb {
  width: 100%;
  border-collapse: collapse;
  border-spacing: 0;
  height: auto;
}
table.iksweb,
table.iksweb td,
table.iksweb th {
  border: 1px solid #dcd5e1;
}
table.iksweb td,
table.iksweb th {
  padding: 10px;
  width: 30px;
  height: 30px;
}
table.iksweb th {
  background: #347c99;
  color: #fff;
  font-weight: normal;
}
.table-header td {
  font-weight: 600;
  font-family: Ubuntu, sans-serif !important;
}
table.iksweb td {
  padding: 10px;
  font-family: Roboto;
}
.footer {
  height: 100px;
}
.latest {
  display: none;
}
.latest:target {
  display: block;
}
.latest-text {
  text-align: center;
  font-family: Ubuntu, sans-serif !important;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  padding-top: 50px;
}
.mobile {
  display: none;
}
.mobile-bid {
  display: none;
}
@media screen and (max-width: 871px) {
  .mobile {
    display: unset;
  }

  .nav-icon {
    margin-left: auto;
  }
  .header-hrefs-mobile {
    display: flex;
    flex-direction: column;
    margin-right: auto;
    font-family: Ubuntu, sans-serif !important;
  }
  .header-href {
    margin-left: 10%;
  }
  .auctions {
    padding-top: 78px;
    font-size: 14px;
  }
  .auctions a {
    color: #04004e;
    text-decoration: none;
  }
  .header-hrefs-mobile {
    padding-top: 50px;

    font-size: 14px;
    background-color: white;
    padding-bottom: 50px;
  }
  #headersID-mobile {
    transition: all 1s ease;
  }
}

@media screen and (max-width: 640px) {
  table.iksweb td {
    font-size: 11px;
  }
  .table-header td {
    font-weight: 600;
    font-family: Ubuntu, sans-serif !important;
  }

  .white-area {
    background-color: white;
    min-height: 200px;

    padding-bottom: 50px;
  }
  table.iksweb td,
  table.iksweb th {
    padding: 4px;
    width: 20px;
    height: 10px;
  }

  .mobile {
    display: unset;
  }
  .desctop {
    display: none;
  }
  .nav-icon {
    margin-left: auto;
  }
  .header-hrefs-mobile {
    display: flex;
    flex-direction: column;
    margin-right: auto;
  }
  .header-href {
    margin-left: 10%;
  }
  .auctions {
    padding-top: 78px;
    font-size: 14px;
  }
  .auctions a {
    color: #04004e;
    text-decoration: none;
  }
  .header-hrefs-mobile {
    padding-top: 50px;

    font-size: 14px;
    background-color: white;
    padding-bottom: 50px;
  }
  #headersID-mobile {
    transition: all 1s ease;
  }
}

/* MENU*/
.nav-icon {
  width: 30px;
  height: 45px;
  position: relative;

  transform: rotate(0deg);
  transition: 0.5s ease-in-out;
  cursor: pointer;
}
.nav-icon span {
  display: block;
  position: absolute;
  height: 3px;
  width: 100%;
  background: white;
  border-radius: 9px;
  opacity: 1;
  left: 0;
  transform: rotate(0deg);
  transition: 0.5s ease-in-out;
}
.nav-icon span:nth-child(1) {
  top: 0px;
}
.nav-icon span:nth-child(2) {
  top: 10px;
}
.nav-icon span:nth-child(3) {
  top: 20px;
}
.nav-icon.open span:nth-child(1) {
  top: 10px;
  transform: rotate(135deg);
}
.nav-icon.open span:nth-child(2) {
  opacity: 0;
  left: -60px;
}
.nav-icon.open span:nth-child(3) {
  top: 10px;
  transform: rotate(-135deg);
}

.menu-action {
  display: none;
}
.menu-action:target {
  display: block;
}

/*  modal */
#overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.4);
  z-index: 999;
  overflow: auto;
  visibility: hidden;
  opacity: 0;
  transition: opacity 0.7s ease-in 0s;
}
.popup {
  top: 30%;
  left: 0;
  right: 0;
  font-size: 14px;
  margin: auto;
  width: 80%;
  min-width: 200px;
  max-width: 600px;
  position: absolute;
  padding: 15px 20px;
  border: 1px solid #666;
  background-color: #fefefe;
  z-index: 1000;
  border-radius: 10px;
  font: 14px/18px "Tahoma", Arial, sans-serif;
  box-shadow: 0 0px 14px rgba(0, 0, 0, 0.4);
}
.close {
  top: 10px;
  right: 10px;
  width: 32px;
  height: 32px;
  position: absolute;
  border: none;
  border-radius: 50%;
  background-color: rgba(0, 130, 230, 0.9);
  box-shadow: 0 2px 5px 0 rgba(0, 0, 0, 0.16), 0 2px 10px 0 rgba(0, 0, 0, 0.12);
  cursor: pointer;
  outline: none;
}
.close:before {
  color: rgba(255, 255, 255, 0.9);
  content: "X";
  font-family: Arial, Helvetica, sans-serif;
  font-size: 14px;
  font-weight: normal;
  text-decoration: none;
  text-shadow: 0 -1px rgba(0, 0, 0, 0.9);
}
.close:hover {
  background-color: rgba(180, 20, 14, 0.8);
}
#overlay .popup p.zag {
  margin: 20px 0 10px;
  padding: 0 0 6px;
  color: tomato;
  font-size: 16px;
  font-weight: bold;
  border-bottom: 1px solid tomato;
}
window input {
  display: block;

  width: 100%;

  padding: 10px 0;

  text-indent: 20px;

  margin: 10px 0;
}

/* Table */

.wrapper {
  display: flex;
  padding: 0 2em;
}

.table {
  margin: 0 0 40px 0;
  width: 100%;

  display: table;
}
@media screen and (max-width: 580px) {
  .table {
    display: block;
  }
}

.row {
  display: table-row;
  background: rgba(255, 255, 255, 0.05);
}

.row:nth-of-type(odd) {
  background: rgba(255, 255, 255, 0.08);
}
.row.header {
  font-weight: 500;
  color: #fff;
  background: #2d176a;
}

@media screen and (max-width: 580px) {
  .row {
    padding: 14px 0 7px;
    display: block;
  }
  .row.header {
    padding: 0;
    height: 6px;
  }
  .row.header .cell {
    display: none;
  }
  .row .cell {
    margin-bottom: 10px;
  }
  .row .cell:before {
    margin-bottom: 3px;
    content: attr(data-title);
    min-width: 98px;
    font-size: 10px;
    line-height: 10px;
    font-weight: bold;
    text-transform: uppercase;
    color: #a4a3c0;
    display: block;
  }
}

.cell {
  padding: 10px 12px;
  display: table-cell;
}

/* Bid button */

.bid-button {
  background-color: #ea004f;
  border-radius: 3px;
  display: inline-block;
  cursor: pointer;
  color: #fff;
  font-size: 15px;
  padding: 3px 5px;
  text-decoration: none;
  -webkit-transition: all 0.3s ease;
  -moz-transition: all 0.3s ease;
  -ms-transition: all 0.3s ease;
  -o-transition: all 0.3s ease;
  transition: all 0.3s ease;
  text-transform: uppercase;
}
.bid-button:hover {
  background: #ce1c58;
  color: #fff;
}
.success-button {
  background-color: #198754;
  border-radius: 3px;
  display: inline-block;
  cursor: pointer;
  color: #fff;
  font-size: 15px;
  padding: 3px 5px;
  text-decoration: none;
  -webkit-transition: all 0.3s ease;
  -moz-transition: all 0.3s ease;
  -ms-transition: all 0.3s ease;
  -o-transition: all 0.3s ease;
  transition: all 0.3s ease;
  text-transform: uppercase;
}
.success-button:hover {
  background: #188044;
  color: #fff;
}
.mobile-bid {
  display: none;
}

@media screen and (max-width: 580px) {
  .none {
    display: none;
  }
  .cell {
    padding: 2px 16px;
    display: block;
  }
  .mobile-bid {
    display: block;

    margin-left: auto;
    margin-right: auto;
    margin-top: 20px;
  }
  .pk-bid {
    display: none;
  }
  a.button {
    width: auto;
    margin-right: -0.1%;
  }
  .menu-button {
    display: flex;
    flex-direction: column;
    margin-right: 10%;
    margin-left: 10%;
  }
  .pk {
    display: none;
  }
  .mobile2 {
    display: block;
  }
  .latest {
    display: block;
  }
  .white-area {
    min-height: 0px;
    border-top: 0px solid #ea004f;
    margin-left: 0px;
    margin-right: 0px;
  }
  .latest-text {
    padding-top: 0px;
    padding: 10px;
  }
  .footer-mobile {
    height: 50vh;
  }
  body {
    overflow: visible;
  }
}

.accordion {
  margin: 50px;
}
.accordion-tabs {
  display: none;
}

.accordion-tab {
  color: #fff;
  text-transform: uppercase;
}

.accordion-content {
  background: #080025;
  border: 6px solid #2d176a;
}
.accordion-tabs :focus {
  outline: none;
}
.accordion-item {
  border-bottom: 1px solid #2d176a;
  background: #080025;
  color: #fff;
}
.accordion-item:last-child {
  border: none;
}
.accordion-item__label {
  margin: 0;
  padding: 1.25rem;
  cursor: pointer;
  transition: padding 0.2s ease;
  position: relative;
}
.accordion-item__label:after {
  content: "";
  height: 4px;
  width: 4px;
  position: absolute;
  top: -4px;
  right: 1.25rem;
  bottom: 0;
  margin: auto;
  border: 3px solid transparent;
  border-radius: 2px;
  transform: rotate(45deg);
  border-color: transparent #fff #fff transparent;
  opacity: 1;
  transition: opacity 0.1s ease;
}
.accordion-item__label:hover {
  background: #ea004f;
}
.accordion-item__container {
  padding: 0 1.25em;
  height: 0;
  overflow: hidden;
  opacity: 0;
  transition: padding 0.2s ease, opacity 0.5s 0.15s ease;
}

.accordion-active .accordion-item__label {
  padding-bottom: 0;
  cursor: inherit;
}
.accordion-active .accordion-item__label:hover {
  background: none;
}
.accordion-active .accordion-item__label:after {
  opacity: 0;
}

h4.accordion-item__title {
  margin-block-start: 0em !important;
  margin-block-end: 0em;
  text-transform: uppercase;
}

.accordion-active .accordion-item__container {
  padding: 1.25em;
  height: auto;
  opacity: 1;
}
.accordion-active .accordion-item__container p:first-child,
.accordion-active .accordion-item__container h1:first-child,
.accordion-active .accordion-item__container h2:first-child,
.accordion-active .accordion-item__container h3:first-child,
.accordion-active .accordion-item__container h4:first-child,
.accordion-active .accordion-item__container h5:first-child,
.accordion-active .accordion-item__container h6:first-child {
  margin-top: 0;
}
.accordion-active .accordion-item__container p:last-child,
.accordion-active .accordion-item__container h1:last-child,
.accordion-active .accordion-item__container h2:last-child,
.accordion-active .accordion-item__container h3:last-child,
.accordion-active .accordion-item__container h4:last-child,
.accordion-active .accordion-item__container h5:last-child,
.accordion-active .accordion-item__container h6:last-child {
  margin-bottom: 0;
}

@media (min-width: 580px) {
  .accordion-item__title {
    display: none;
  }

  .row {
    display: flex;
  }

  .accordion-tabs {
    display: flex;
    background: rgba(68, 127, 255, 0.1);
  }
  .accordion-tabs .accordion-tab {
    background: #080025;
    padding: 1rem 2rem;
    font: inherit;
    flex: 1;
    border: none;
    cursor: pointer;
    transition: background 0.1s ease;
  }
  .accordion-tabs .accordion-tab:hover {
    background: rgba(249, 249, 249, 0.1);
  }
  .accordion-tabs .accordion-tab:last-child {
    border-right: 0;
  }
  .accordion-tabs .accordion-tab.accordion-active {
    background: #2d176a;
  }

  .accordion-item {
    display: none;
    background: #fff;
    min-height: 260px;
    background: #080025;

    padding: 20px;
  }

  .accordion-item__label,
  .accordion-item__container {
    padding: 0;
    transition: inherit;
  }

  .accordion-item.accordion-active {
    display: block;
  }
  .accordion-item.accordion-active .accordion-item__container {
    padding: 0;
  }
}
* {
  box-sizing: border-box;
}

.accordion {
  box-shadow: 0 1em 2em -0.9em rgba(0, 0, 0, 0.7);
  border-radius: 3px;
  overflow: hidden;
  width: 100%;
  max-width: 900px;
  margin: 100px auto;
}

.accordion + p {
  color: rgba(255, 255, 255, 0.8);
  font-weight: 300;
  font-size: 0.9rem;
  margin-top: 2rem;
}

.applicants {
  display: flex;
  flex-direction: column;
}
.width {
  max-width: 1300px;
  margin-top: 70px;
  margin-right: auto;
  margin-left: auto;
}
.auction-info {
  display: flex;
  padding: 2em;
  justify-content: space-between;
}

.info {
  display: flex;
  width: 100%;
  max-width: 300px;
  justify-content: space-between;
}

.bottom-text {
  margin-top: 15px;

  font-weight: 500;
  font-size: 1.25rem;
}

/* Bid button */

.bid-button {
  background-color: #ea004f;
  border-radius: 3px;
  display: inline-block;
  cursor: pointer;
  color: #fff;
  font-size: 15px;
  padding: 3px 5px;
  text-decoration: none;
  -webkit-transition: all 0.3s ease;
  -moz-transition: all 0.3s ease;
  -ms-transition: all 0.3s ease;
  -o-transition: all 0.3s ease;
  transition: all 0.3s ease;
}
.bid-button:hover {
  background: #ce1c58;
  color: #fff;
}

.success-button {
  background-color: #198754;
  border-radius: 3px;
  display: inline-block;
  cursor: pointer;
  color: #fff;
  font-size: 15px;
  padding: 3px 5px;
  text-decoration: none;
  -webkit-transition: all 0.3s ease;
  -moz-transition: all 0.3s ease;
  -ms-transition: all 0.3s ease;
  -o-transition: all 0.3s ease;
  transition: all 0.3s ease;
  text-transform: uppercase;
}
.success-button:hover {
  background: #188044;
  color: #fff;
}

/* Table */

.wrapper {
  display: flex;
  padding: 0 2em;
}

.table {
  margin: 0 0 40px 0;
  width: 100%;
  display: table;
}
@media screen and (max-width: 580px) {
  .accordion {
    margin: 20px auto;
  }
  .table {
    display: flex !important;
    flex-direction: column;
  }
  .accordion-content {
    margin: 0 16px;
  }
  .auction-info {
    padding: 1em 0;
    flex-direction: column;
  }
  .bid-button {
    width: 100%;
    text-align: center;
    padding: 10px;
    margin-top: 1em;
  }
  .wrapper {
    padding: 0;
  }
}

.row {
  display: table-row;
}

.row.header {
  font-weight: 500;
  color: #fff;
}

.full-width {
  width: 100% !important
}

@media screen and (max-width: 580px) {
  .row {
    padding: 14px 0 7px;
    display: flex;
    flex-direction: column;
  }
  .row.header {
    padding: 0;
    height: 6px;
  }
  .row.header .cell {
    display: none;
  }
  .row .cell {
    margin-bottom: 10px;
  }
  .row .cell:before {
    margin-bottom: 3px;
    content: attr(data-title);
    min-width: 98px;
    font-size: 10px;
    line-height: 10px;
    font-weight: bold;
    text-transform: uppercase;
    color: #a4a3c0;
    display: block;
  }
}

.cell {
  padding: 10px 12px;
  display: table-cell;
}

.actionCell {
  display: flex;
  flex-direction: row;
  justify-content: space-around;
}

.flex-container {
  display: flex;
  align-items: stretch;
}

.flex-item {
  margin-left: 5px;
  margin-right: 5px;
  flex-grow: 1;
  text-align: center;
}

.align-right {
  display: flex;
  flex-direction: row;
  justify-content: right;
}
</style>
