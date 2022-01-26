export default {
  isConnected(state) {
    return state.web3.isConnected;
  },

  initLoading(state) {
    return state.initLoading
  },

  activeNetwork(state) {
    return state.eth.networks.find((n) => n.chain_id === state.web3.chainId);
  },

  availableNetworks(state) {
    return state.eth.networks
  },

  web3(state) {
    return state.web3
  },

  celltoken(state) {
    return state.cellTokenInfo
  },

  activeAuction(state) {
    const totalScore = state.activeAuctionUser.applicants.reduce((totalValue, cur) => totalValue + parseInt(cur.totalScore), 0)
    return { ...state.activeAuctionUser, totalScore }
  },

  passedAuctions(state) {
    return state.passedAuctions
  },

  winners(state) {
    return state.winners
  },

  futureAuction(state) {
    return {...state.futureAuctionUser}
  },

  activeAuctionAdmin(state) {
    const totalScore = state.activeAuctionAdmin.applicants.reduce((totalValue, cur) => totalValue + parseInt(cur.totalScore), 0)
    return { ...state.activeAuctionAdmin, totalScore }
  },

  futureAuctionAdmin(state) {
    return {...state.futureAuctionAdmin}
  },

  bidTokens(state) {
    return state.bidTokens
  },

  claimFunds(state) {
    return state.claimFunds
  }
}
