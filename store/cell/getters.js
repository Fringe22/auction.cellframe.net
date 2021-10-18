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

  web3(state) {
    return state.web3
  },

  celltoken(state) {
    return state.cellTokenInfo
  },

  activeAuction(state) {
    const totalScore = state.activeParticipants.reduce((totalValue, cur) => totalValue + parseInt(cur.totalValue), 0)
    return { ...state.activeAuction, totalScore }
  },

  activeParticipants(state) {
    return state.activeParticipants
  },

  activeApplicants(state) {
    return state.activeApplicants
  },

  passedAuctions(state) {
    return state.passedAuctions
  },

  winners(state) {
    return state.winners
  },

  futureAuction(state) {
    return state.futureAuction
  },

  futureApplicants(state) {
    return state.futureApplicants
  },

  futureParticipants(state) {
    return state.futureParticipants
  },
}
