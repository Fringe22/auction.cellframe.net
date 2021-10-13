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
          data-actab-id="1"
          v-on:click="onChangeTab(1)"
        >
          Latest
        </button>
        <button
          class="accordion-tab"
          :class="[current === 2 ? 'accordion-active' : '']"
          data-actab-group="0"
          data-actab-id="2"
          v-on:click="onChangeTab(2)"
        >
          Future
        </button>
        <button
          class="accordion-tab"
          :class="[current === 3 ? 'accordion-active' : '']"
          data-actab-group="0"
          data-actab-id="3"
          v-on:click="onChangeTab(3)"
        >
          Winners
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
            <div v-if="this.activeAuction.auctionState == 1 || this.activeAuction.auctionState == 2 || this.activeAuction.auctionState == 3"  class="auction-info">
              <div class="info">
                <div class="indicator">
                  <div class="high-text">First</div>
                  <div class="bottom-text">1</div>
                </div>
                <div class="indicator">
                  <div class="high-text">Last</div>
                  <div class="bottom-text">{{this.activeAuction.maxRange}}</div>
                </div>
                <div class="indicator">
                  <div class="high-text">Total Score</div>
                  <div class="bottom-text">{{this.activeAuctionTotalFund}}</div>
                </div>
              </div>
              <div v-if="this.activeAuction.auctionState != 3" class="add-bid">
                <div class="bid-button bid" @click="showApplyModal()">
                  <a>Apply</a>
                </div>
              </div>
            </div>
            <div  v-if="this.activeAuction.auctionState == 1 || this.activeAuction.auctionState == 2 || this.activeAuction.auctionState == 3"  class="wrapper">
              <div class="table">
                <div class="row header">
                  <div class="cell">Latest Score</div>
                  <div class="cell">Bidder</div>
                  <div class="cell">Project Name</div>
                  <div class="cell">Crowdloan</div>
                  <div class="cell">Leases</div>
                  <div class="cell">Score</div>
                  <div v-if="this.activeAuction.auctionState == 2" class="cell">Action</div>
                </div>

                <div v-for="(part, index) in this.activeParties" :key="index" class="row">
                  <div class="cell latest-bidds" data-title="Latest-bidds">
                    {{part.last_score}}
                  </div>
                  <div class="cell bidder" data-title="Bidder">{{part.bidder}}</div>
                  <div class="cell project_name" data-cell="Project Name">{{part.project_name}}</div>
                  <div class="cell crownloan" data-title="Crowdloan">{{part.isCrowdloan}}</div>
                  <div class="cell leases" data-title="Leases">{{part.leases}}</div>
                  <div class="cell value" data-title="Value">{{part.totalValue}}</div>
                  <div v-if="part.auctionState == 2" class="cell action">
                    <div  class="add-bid">
                      <div class="bid-button bid" @click="showBidModal(index)">
                        <a>+ Bid</a>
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
          <div v-for="(auction, aindex) in this.passedAuctions" :key="aindex" class="accordion-item__container">
            <div class="auction-info">
            </div>
            <div class="wrapper">
              <div class="table">
                <div class="row header">
                  <div class="cell">Project Name</div>
                  <div class="cell">Crowdloan</div>
                  <div class="cell">Leases</div>
                  <div class="cell">Value</div>
                  <div class="cell">Manager</div>
                </div>

                <div v-for="(part, index) in auction" :key="index" class="row">
                  <div class="cell project-name" data-title="Project Name">{{part.project_name}}</div>
                  <div class="cell crownloan" data-title="Crowdloan">{{part.isCrowdloan ? 'YES' : 'NO'}}</div>
                  <div class="cell leases" data-title="Leases">{{part.st_rng}}-{{part.end_rng}}</div>
                  <div class="cell value" data-title="Value">{{part.totalValue}}</div>
                  <div class="cell manager" data-title="Manager">{{part.owner.substring(0,6)+'...'+part.owner.substring(part.owner.length-4,part.owner.length)}}</div>
                </div>
              </div>
            </div>
          </div>
        </article>
        <article
          class="accordion-item"
          :class="[current === 2 ? 'accordion-active' : '']"
          data-actab-group="0"
          data-actab-id="2"
          v-on:click="onChangeTab(2)"
        >
          <div class="accordion-item__container">
            <div v-if="this.futureAuction.auctionState != 0"  class="auction-info">
              <div class="info">
                <div class="indicator">
                  <div class="high-text">First</div>
                  <div class="bottom-text">1</div>
                </div>
                <div class="indicator">
                  <div class="high-text">Last</div>
                  <div class="bottom-text">{{this.futureAuction.maxRange}}</div>
                </div>
              </div>
              <div class="add-bid">
                <div class="bid-button bid" @click="showApplyModal()">
                  <a>Apply</a>
                </div>
              </div>
            </div>
            <div v-if="this.futureAuction.auctionState == 1" class="wrapper">
              <div class="table">
                <div class="row header">
                  <div class="cell">Project Name</div>
                  <div class="cell">Crowdloan</div>
                  <div class="cell">Leases</div>
                </div>

                <div v-for="(part, index) in this.futureParticipants" :key="index" class="row">
                  <div class="cell Project Name" data-title="Project Name">{{part.project_name}}</div>
                  <div class="cell crownloan" data-title="Crowdloan">{{part.isCrowdloan ? 'YES' : 'NO'}}</div>
                  <div class="cell leases" data-title="Leases">{{part.st_rng}}-{{part.end_rng}}</div>
                </div>
              </div>
            </div>
          </div>
        </article>
        <article
          class="accordion-item"
          :class="[current === 3 ? 'accordion-active' : '']"
          data-actab-group="0"
          data-actab-id="3"
          v-on:click="onChangeTab(3)"
        >
          <div class="accordion-item__container">
            <div class="auction-info">
            </div>
            <div class="wrapper">
              <div class="table">
                <div class="row header">
                  <div class="cell">Project Name</div>
                  <div class="cell">Crowdloan</div>
                  <div class="cell">Leases</div>
                  <div class="cell">Value</div>
                  <div class="cell">Manager</div>
                </div>

                <div v-for="(part, index) in this.winners" :key="index" class="row">
                  <div class="cell project_name" data-title="Project Name">{{part.project_name}}</div>
                  <div class="cell crownloan" data-title="Crowdloan">{{part.isCrowdloan ? 'YES' : 'NO'}}</div>
                  <div class="cell leases" data-title="Leases">{{part.st_rng}}-{{part.end_rng}}</div>
                  <div class="cell value" data-title="Value">{{part.totalValue}}</div>
                  <div class="cell manager" data-title="Manager">{{part.owner.substring(0,6)+'...'+part.owner.substring(part.owner.length-4,part.owner.length)}}</div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </section>
      <modal name="vote-modal" :width="300" :height="300">
        <div class="bid-modal">
          <h1 class="title-modal" align="center">Contribute</h1>
          <div class="inner-div">
            <div style="margin-bottom: 10px;">
              <span class="title-input-area bid-text">Range: </span>
              <input class="input-area" style="" type="number" min="1" max="8" v-model.number="st_rng" /> ~
              <input class="input-area" type="number" min="1" max="8" v-model.number="end_rng"/>
            </div>
            <div style="margin-bottom: 10px;">
              <span class="title-input-area bid-text">Value: </span> <input class="input-area" v-model.number="amount" />
            </div>
            <button class="vote-button" @click="voteToProject()" :disabled="loading">BID</button>
          </div>
        </div>
      </modal>

      <modal class="apply-modal-area" name="apply-modal" :width="320" :height="750">
        <div class="bid-modal">
          <h1 class="title-modal" align="center">Apply</h1>
          <div class="inner-div">
            <div style="margin-bottom: 10px;">
              <span class="title-input-area">ProjectName: </span>
              <input v-model="projectName"  class="full-width input-area" style="font-size: large;" />
            </div>
            <div style="margin-bottom: 10px;">
              <span class="title-input-area">CrowdLoan: </span>
              <select v-model="isCrowdedLoan" class="full-width input-area" style="font-size: large;">
                <option value=1>Yes</option>
                <option value=0>No</option>
              </select>
            </div>
            <div>
              <span class="title-input-area">Range: </span>
            </div>
            <div style="margin-bottom: 10px; display:flex; align-items: center;">
              <input class="input-area" type="number" min="1" max="8" v-model.number="applyStRng" style="flex-grow:1; font-size: large;" /> ~
              <input class="input-area" type="number" min="1" max="8" v-model.number="applyEndRng" style="flex-grow:1; font-size: large;"/>
            </div>
            <div style="margin-bottom: 10px;">
              <span class="title-input-area">URL: </span> <input type="text" v-model="url" class="full-width input-area" style="font-size: large;"/>
            </div>
            <div class="checkbox-gov">
              <input type="checkbox" v-model="hasGovernance" style="font-size: large;" /> hasGovernance
            </div>
            <div class="gov-data-token">
              Token Name: <input v-model="token_name" class="full-width input-area-gov" style="font-size: large;" :disabled="!hasGovernance"/>
              MAX_SUPPLY: <input v-model.number="max_supply" type="number" class="full-width input-area-gov" style="font-size: large;" :disabled="!hasGovernance"/>
              MAX_REWARDS: <input v-model.number="max_reward" type="number" class="full-width input-area-gov" style="font-size: large;" :disabled="!hasGovernance"/>
              Token Per Score: <input v-model.number="mag" type="number" class="full-width input-area-gov" style="font-size: large;" :disabled="!hasGovernance"/>
            </div>
            <button class="vote-button" @click="applyProject()" :disabled="loading">Apply</button>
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
import CellToken from '../../contracts/CellToken.json'

export default {
  name: 'ContentView',
  data: () => ({
    current: 0,
    web3Obj: new Web3(Web3.givenProvider || 'ws://localhost:8545'),
    contractObj: {},
    tokenContractObj: {},
    ethereum: window.ethereum,
    networkId: '1',
    account: '',
    activeAuction: {},
    futureAuction: {},
    activeParticipants: [],
    futureParticipants: [],
    passedAuctions: [],
    winners: [],
    st_rng: 1,
    end_rng: 1,
    amount: 0,
    cur_participant: '',
    projectName: '',
    isCrowdedLoan: 0,
    applyStRng: 1,
    applyEndRng: 1,
    url: '',
    hasGovernance: false,
    token_name: '',
    max_supply: 0,
    max_reward: 0,
    mag: 1,
    loading: false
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
    },
    activeParties () {
      return this.activeParticipants.map(par => ({
        last_score: par.last_score,
        project_name: par.project_name,
        bidder: par.bidder.substring(0, 6) + '...' + par.bidder.substring(par.bidder.length - 4, par.bidder.length),
        isCrowdloan: par.isCrowdloan ? 'YES' : 'NO',
        leases: par.st_rng + '-' + par.end_rng,
        totalValue: par.totalValue,
        auctionState: this.activeAuction.auctionState
      }))
    },
    activeAuctionTotalFund () {
      return this.activeParticipants.reduce((totalValue, cur) => totalValue + parseInt(cur.totalValue), 0)
    }
  },

  created () {
    console.log('created')
    if (window.ethereum) {
      this.web3Obj.eth.getAccounts().then(result => {
        this.account = result[0]
        console.log(this.account)
      })
      this.tokenContractObj = new this.web3Obj.eth.Contract(CellToken.abi, CellToken.deployedAddress)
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
        console.log(this.activeAuction)
      })
    },

    async getActiveParticipants () {
      await this.contractObj.methods.getDeployedPartipants(0).call().then(async res => {
        const promises = res.map(async address => {
          const partContractObj = new this.web3Obj.eth.Contract(Participant.abi, address)
          const res = await partContractObj.methods.getParticipantInfo().call()
          return res
        })
        this.activeParticipants = await Promise.all(promises)
        this.activeParticipants = this.activeParticipants.map((pat, i) => ({
          ...pat,
          address: res[i]
        }))
        console.log('activeParticipants:', this.activeParticipants)
      })
    },

    async getFutureAuction () {
      console.log('getFutureAuction')
      await this.contractObj.methods.getFutureAuction().call().then(async res => {
        this.futureAuction = res
        console.log(this.futureAuction)
      })
    },

    async getFutureParticipants () {
      await this.contractObj.methods.getDeployedPartipants(1).call().then(async res => {
        const promises = res.map(async address => {
          const partContractObj = new this.web3Obj.eth.Contract(Participant.abi, address)
          const res = await partContractObj.methods.getParticipantInfo().call()
          return res
        })
        this.futureParticipants = await Promise.all(promises)
        this.futureParticipants = this.futureParticipants.map((pat, i) => ({
          ...pat,
          address: res[i]
        }))
        console.log(this.futureParticipants)
      })
    },

    async getPassedAuctions () {
      await this.contractObj.methods.getPassedAuctionCount().call().then(async res => {
        let temp = []
        for (let i = 1; i <= res; i++) temp.push(i)
        const promises1 = temp.map(async (val, idx) => {
          const auction = await this.contractObj.methods.getPassedAuction(idx).call()
          return auction
        })
        const auctionAddresses = await Promise.all(promises1)
        const promises2 = auctionAddresses.map(async auction => {
          const promises = auction.map(async addr => {
            const partContractObj = new this.web3Obj.eth.Contract(Participant.abi, addr)
            const res = await partContractObj.methods.getParticipantInfo().call()
            return res
          })
          const res = await Promise.all(promises)
          return res
        })
        this.passedAuctions = await Promise.all(promises2)
        console.log('passedAuctions:', this.passedAuctions)
      })
    },

    async getWinners () {
      await this.contractObj.methods.getWinnerParticipants().call().then(async res => {
        const promises = res.map(async address => {
          const partContractObj = new this.web3Obj.eth.Contract(Participant.abi, address)
          const res = await partContractObj.methods.getParticipantInfo().call()
          return res
        })
        this.winners = await Promise.all(promises)
        console.log(this.winners)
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
      this.getActiveParticipants()
      this.getFutureAuction()
      this.getFutureParticipants()
      this.getPassedAuctions()
      this.getWinners()
    },

    onChangeTab (index) {
      this.current = index
    },

    showBidModal (index) {
      this.st_rng = this.activeParticipants[index].st_rng
      this.end_rng = this.activeParticipants[index].end_rng
      this.amount = 10
      this.cur_participant = this.activeParticipants[index].address
      this.$modal.show('vote-modal')
    },

    showApplyModal () {
      this.projectName = ''
      this.isCrowdedLoan = 0
      this.applyStRng = 1
      this.applyEndRng = 8
      this.url = ''
      this.$modal.show('apply-modal')
      console.log('showing appy modal')
    },

    async applyProject () {
      console.log('Applying project', this.projectName, this.isCrowdedLoan, this.applyStRng, this.applyEndRng, this.url, this.current)
      const isActive = this.current === 0 ? 0 : 1
      this.loading = true
      try {
        await this.tokenContractObj.methods.approve(this.contractAddr, 10).send({ from: this.account }).then(res => {
          console.log('Approved to spend 10')
          this.contractObj.methods.applyTo(isActive, this.projectName, this.isCrowdedLoan, this.applyStRng, this.applyEndRng, this.url, this.hasGovernance, this.token_name, this.max_supply, this.max_reward, this.mag).send({ from: this.account }).then(res => {
            console.log(res)
            document.location.reload()
          })
        })
      } catch (error) {
        this.loading = false
      }
    },

    async voteToProject () {
      console.log('Vote to project: ', this.st_rng, this.end_rng, this.amount, this.cur_participant)
      const partContractObj = new this.web3Obj.eth.Contract(Participant.abi, this.cur_participant)
      this.loading = true
      try {
        await this.tokenContractObj.methods.approve(this.cur_participant, this.amount).send({ from: this.account }).then((res, rej) => {
          partContractObj.methods.vote(this.st_rng, this.end_rng, this.amount).send({ from: this.account }).then(res => {
            console.log(res)
            document.location.reload()
          })
        })
      } catch (error) {
        // console.log(error)
        this.loading = false
      }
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
  font-size: large;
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
  width: 100%;
  margin-top: 10px;
  cursor: pointer;
  color: #fff;
  border: none;
  font-size: 18px;
    padding: 8px 16px;
    text-decoration: none;
    -webkit-transition: all .3s ease;
    transition: all .3s ease;
    text-transform: uppercase;
    font-family: 'Blinker';
    letter-spacing: 1px;
  text-decoration: none;
  -webkit-transition: all 0.3s ease;
  -moz-transition: all 0.3s ease;
  -ms-transition: all 0.3s ease;
  -o-transition: all 0.3s ease;
  transition: all 0.3s ease;
}

.vote-button:hover {
background: #FF0358;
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
  display: flex;
  align-items: center;
}

.button:hover {
  background: #FF0358;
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
@media screen and (max-width: 780px) {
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

@media screen and (max-width: 780px) {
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

.cell.value, .cell.latest-bidds {
  word-break: break-word;
}

/* Bid button */

.bid-button {
  background-color: #ea004f;
  border-radius: 3px;
  display: inline-block;
  cursor: pointer;
  color: #fff;
  font-size: 16px;
  padding: 12px 24px;
  text-decoration: none;
  -webkit-transition: all 0.3s ease;
  -moz-transition: all 0.3s ease;
  -ms-transition: all 0.3s ease;
  -o-transition: all 0.3s ease;
  transition: all 0.3s ease;
  text-transform: uppercase;
  font-weight: 500;
  font-family: 'Blinker';
  letter-spacing: 1px;
    min-width: 90px;
    height: 36px;
    display: flex;
    align-content: center;
    align-items: center;
}
.bid-button:hover {
  background: #FF0358;
  color: #fff;
}
.mobile-bid {
  display: none;
}

@media screen and (max-width: 780px) {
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
    background: transparent;
    column-gap: 6px;
  }
  .accordion-tabs .accordion-tab {
    background: #080025;
    padding: 1rem 2rem;
    font: inherit;
    flex: 1;
    border: none;
    cursor: pointer;
    font-family: 'Blinker', sans-serif;
      -webkit-transition: all 0.3s ease;
  -moz-transition: all 0.3s ease;
  -ms-transition: all 0.3s ease;
  -o-transition: all 0.3s ease;
  transition: all 0.3s ease;
  }
  .accordion-tabs .accordion-tab:hover {
    background: #492E95;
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
/*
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
  background: #FF0358;
  color: #fff;
}
*/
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
@media screen and (max-width: 780px) {
  .accordion {
    margin: 20px auto;
    padding: 0 16px;
  }
  .table {
    display: flex !important;
    flex-direction: column;
  }
  .accordion-content {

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
/* Modal*/

.input-area {
    background: #F2F0F8;
    border-radius: 3px;
    border: 2px solid rgb(164, 163, 192);
    padding: 5px;
    margin-top: 4px;
    font-family: 'Blinker';
}
.input-area-gov {
    border-radius: 3px;
    border: 2px solid rgb(164, 163, 192);
    padding: 5px;
    margin-top: 4px;
    font-family: 'Blinker';
}

.title-input-area {
  font-size: 17px;
}
.title-input-area .bid-text {
  font-size: 16px;
  width: 50px;
}

.vm--container {
  overflow-y: scroll;
}

.vm--modal {
    background-color: transparent;
}

.checkbox-gov {
  font-size: 18px;
  margin-top: 30px;
}

.gov-data-token {
  margin-top: 10px;
  font-size: 16px;
  display: flex;
  flex-direction: column;
  margin-top: 10px;
  row-gap: 6px;
}



.title-modal {
  font-size: 24px;
}
</style>
