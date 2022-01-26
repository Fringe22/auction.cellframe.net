export default {
  SET_INIT_LOADING(state, isLoading) {
    state.initLoading = isLoading;
  },

  SET_CELL_INFO(state, info) {
    const keys = Object.keys(info);
    state.cellTokenInfo = {
      ...state.cellTokenInfo,
      ...keys.reduce((o, key) => ({ ...o, [key]: info[key] }), {}),
    };
  },

  SET_WEB3_IS_CONNECTED(state, isConnected) {
    state.web3.isConnected = isConnected;
  },

  SET_WEB3_CHAIN_ID(state, chainId) {
    state.web3.chainId = chainId;
  },

  SET_WEB3_INSTANCE(state, web3) {
    state.web3.instance = web3;
  },

  SET_WEB3_PROVIDER(state, provider) {
    state.web3.provider = provider;
  },

  SET_WEB3_USER_ADDRESS(state, addy) {
    state.web3.address = addy;
  },

  SET_WEB3_MAIN_BALANCE(state, balance) {
    state.web3.mainCurrencyBalance = balance;
  },

  SET_WINNERS(state, winners) {
    state.winners = winners;
  },

  SET_PASSED_AUCTIONS(state, passedAuctions) {
    state.passedAuctions = passedAuctions;
  },

  SET_ACTIVE_AUCTION_USER(state, activeAuction) {
    state.activeAuctionUser = activeAuction.applicants?activeAuction: {applicants:[], auctionState: 0};
  },

  SET_FUTURE_AUCTION_USER(state, futureAuction) {
    state.futureAuctionUser = futureAuction.applicants?futureAuction: {applicants:[], auctionState: 0};
  },

  SET_ACTIVE_AUCTION_ADMIN(state, activeAuction) {
    state.activeAuctionAdmin = activeAuction.applicants?activeAuction: {applicants:[], auctionState: 0};
  },

  SET_FUTURE_AUCTION_ADMIN(state, futureAuction) {
    state.futureAuctionAdmin = futureAuction.applicants?futureAuction: {applicants:[], auctionState: 0};
  },

  SET_BID_TOKENS(state, bidTokens) {
    state.bidTokens = bidTokens
  },

  SET_CLAIME_FUNDS(state, claimFunds) {
    state.claimFunds = claimFunds
  }
}
