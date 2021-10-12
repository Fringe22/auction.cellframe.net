<template>
  <div class="app-header">
    <div class="logo">
      <a href="https://auction.cellframe.net"><img src="../assets/logo/cellframe-logo.svg" alt=""></a>
    </div>

    <div data-connect="" class="buttons">
      <button v-if="!account" type="button" class="button" @click="connectWallet(1)">
        <span> Connect Wallet </span>
      </button>
      <button v-else type="button" class="button" @click="connectWallet(2)">
        <img class="metamask_icon" src="../assets/providers/metamask.svg">
        <span  class="lg:block">{{this.account.substring(0,6)+"..."+this.account.substring(this.account.length-4,this.account.length)}}</span>
      </button>
    </div>
  </div>
</template>

<script>
import Web3 from 'web3'

export default {
  name: 'TopBar',
  data () {
    return {
      web3Obj: new Web3(Web3.givenProvider || 'ws://localhost:8545'),
      contractObj: {},
      ethereum: window.ethereum,
      networkId: '1',
      account: ''
    }
  },

  computed: {
    web3 () {
      return this.$store.state.web3
    },
    cahinId () {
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
    connectWallet: async function (param) {
      if (param === 1) {
        await window.ethereum.request({method: 'eth_requestAccounts'}).then(result => {
          document.location.reload()
        })
      } else {
        console.log('here', this.$store.state.web3.coinbase)
        let params = [
          {
            from: this.$store.state.web3.coinbase,
            to: ''
          }
        ]
        await window.ethereum
          .request({
            method: 'eth_sendTransaction',
            params
          })
          .then(result => {
            console.log(result)
          })
          .catch(error => {
            console.log(error)
          })
      }
    },
    chainChanged (networkId) {
      this.networkId = networkId
      console.log('chainChanged - networkID: ', networkId)
      if (Number(networkId) === 3) {
        this.web3Obj = new Web3(Web3.givenProvider || 'ws://localhost:8545')
        this.contractAddr = '0x76f65b43eeeeererer'
      } else {
        console.log('please change your network to ethereum mainnet')
      }
    }
  }
}

</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.app-header {
  padding: 0 8px;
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

.metamask_icon {
  width: 16px;
  height: 16px;
  margin-right: 5px;
}

/* HEADER */
.logo{
    width: auto;
    max-width: none;
    height: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
}

.buttons:last-child {
    margin-bottom: 0;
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
    margin-bottom: .5rem;
}

.button {
    font-family: 'Blinker', sans-serif;
    position: relative;
    display: flex;
    padding: 0 24px;
    min-height: 38px;
    font-size: 1em;
    border: 0;
    color: #fff;
    background: #ea004f;
    border-radius: 3px;
    cursor: pointer;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    text-align: center;
    white-space: nowrap;
   -webkit-transition: all 0.3s ease;
  -moz-transition: all 0.3s ease;
  -ms-transition: all 0.3s ease;
  -o-transition: all 0.3s ease;
  transition: all 0.3s ease;
}

.button:hover {
    background: #ce1c58;
}
</style>
