import BigNumber from "bignumber.js";
import Web3 from 'web3';
import sleep from '../../factories/Sleep'
import ExponentialBackoff from "../../factories/ExponentialBackoff";
import ERC20 from "../../factories/web3/ERC20";
import Primary from "../../factories/web3/Primary";
import Participant from "~/factories/web3/Participant";
import Web3Modal from "../../factories/web3/Web3Modal";
import axios from 'axios';

const API_URL = 'http://192.168.104.30:5000/api';

export default {
  async init({ commit, dispatch, getters, state }, reset = false) {
    try {
      if (state.web3 && state.web3.isConnected && !reset) return;
      commit("SET_INIT_LOADING", true);
      const { provider, web3 } = await Web3Modal.connect();
      commit("SET_WEB3_PROVIDER", provider);
      commit("SET_WEB3_INSTANCE", web3);
      const resetConnection = async () => {
        dispatch("disconnect");
        await dispatch("init", true);
        localStorage.cellLoggedIn = true
        localStorage.WEB3_CONNECT_CACHED_PROVIDER = '"injected"'
      };
      Web3Modal.bindProviderEvents({
        accountsChanged: resetConnection,
        chainChanged: resetConnection,
        disconnect: () => dispatch("disconnect"),
      });
      commit("SET_WEB3_CHAIN_ID", await web3.eth.getChainId());
      commit("SET_WEB3_IS_CONNECTED", true);
      const [accountAddy] = await web3.eth.getAccounts();
      commit("SET_WEB3_USER_ADDRESS", accountAddy);
      dispatch('getCellInfo');
    } catch (err) {
      console.log(err)
    } finally {
      commit("SET_INIT_LOADING", false)
      localStorage.cellLoggedIn = true
    }
  },

  disconnect({ commit }) {
    commit("SET_WEB3_PROVIDER", null);
    commit("SET_WEB3_INSTANCE", null);
    commit("SET_WEB3_IS_CONNECTED", false);
    commit("SET_WEB3_CHAIN_ID", null);
    commit("SET_WEB3_USER_ADDRESS", "");

    // Clear cached provider to be able to switch between providers when disconnecting wallet
    Web3Modal.clearCachedProvider();
    localStorage.removeItem("cellLoggedIn")
  },

  async loadAuctioData({ dispatch }) {
    dispatch('getActiveAuctionInfo')
    dispatch('getFutureAuctionInfo')
    dispatch('getActiveParticipants')
    dispatch('getFutureParticipants')
    dispatch('getPassedAuctions')
    dispatch('getWinners')
  },

  async getErc20TokenInfo({ state }, tokenAddy) {
    const userAddy = state.web3.address;
    const contract = ERC20(state.web3.instance, tokenAddy);
    const [name, symbol, decimals, userBalance] = await Promise.all([
      contract.methods.name().call(),
      contract.methods.symbol().call(),
      contract.methods.decimals().call(),
      contract.methods.balanceOf(userAddy).call(),
    ]);
    return {
      address: tokenAddy,
      name,
      symbol,
      decimals,
      userBalance,
    };
  },

  async genericErc20Approval(
    { state },
    { spendAmount, tokenAddress, delegateAddress, unlimited }
  ) {
    if (new BigNumber(spendAmount || 0).lte(0)) return;

    unlimited = unlimited === true ? true : false;
    const userAddy = state.web3.address;
    const contract = ERC20(state.web3.instance, tokenAddress);
    const [userBalance, currentAllowance] = await ExponentialBackoff(
      async () => {
        return await Promise.all([
          contract.methods.balanceOf(userAddy).call(),
          contract.methods.allowance(userAddy, delegateAddress).call(),
        ]);
      }
    );
    if (new BigNumber(currentAllowance).lte(spendAmount || 0)) {
      await contract.methods
        .approve(
          delegateAddress,
          unlimited ? new BigNumber(2).pow(256).minus(1).toFixed() : userBalance
        )
        .send({ from: userAddy });
    }
  },

  async getCellInfo({ commit, dispatch, getters, state }) {
    const activeNetwork = getters.activeNetwork;

    if (!activeNetwork) {
      await sleep(500);
      return await dispatch("getCellInfo");
    }

    const tokenAddr = activeNetwork.contracts.celltoken;
    const tokenInfo = await dispatch('getErc20TokenInfo', tokenAddr);
    commit('SET_CELL_INFO', tokenInfo);
  },

  async getActiveAuctionUser({ commit, dispatch, getters, state }) {
    let activeAuction = await axios.get(`${API_URL}/getActiveAuctionUser`);
    console.log('activeAuction: ', activeAuction.data)
    commit('SET_ACTIVE_AUCTION_USER', activeAuction.data);
  },

  async getFutureAuctionUser({ commit, dispatch, getters, state }) {
    let futureAuction = await axios.get(`${API_URL}/getFutureAuctionUser`);
    console.log('futureAuctionUser: ', futureAuction.data);
    commit('SET_FUTURE_AUCTION_USER', futureAuction.data);
  },

  async getActiveAuctionAdmin({ commit, dispatch, getters, state }) {
    let activeAuction = await axios.get(`${API_URL}/getActiveAuctionAdmin`);
    console.log('activeAuctionAdmin: ', activeAuction.data);
    commit('SET_ACTIVE_AUCTION_ADMIN', activeAuction.data);
  },

  async getFutureAuctionAdmin({ commit, dispatch, getters, state }) {
    let futureAuction = await axios.get(`${API_URL}/getFutureAuctionAdmin`);
    console.log('futureAuctionAdmin: ', futureAuction.data);
    commit('SET_FUTURE_AUCTION_ADMIN', futureAuction.data);
  },

  async applyProject({ commit, dispatch, getters, state }, { info }) {
    const activeNetwork = getters.activeNetwork;
    const web3 = state.web3.instance;
    const userAddr = state.web3.address

    if (!activeNetwork) {
      await sleep(500);
      return await dispatch("applyProject");
    }

    const amount = new BigNumber('1000')
      .times(
        new BigNumber(10).pow(state.cellTokenInfo.decimals)
      )
      .toFixed()

    const PrimaryContract = Primary(web3, activeNetwork.contracts.primary)
    await dispatch('genericErc20Approval', {
      spendAmount: amount,
      tokenAddress: activeNetwork.contracts.celltoken,
      delegateAddress: activeNetwork.contracts.primary
    })
    await PrimaryContract.methods.applyTo(info.auctionID, info.projectName, info.projectType, info.leases[0], info.leases[1], info.url, info.tokenAddress)
      .send({ from: userAddr })
  },

  async bidToProject({ commit, dispatch, getters, state }, { projectID, amount, leases, tokenAddress }) {
    const activeNetwork = getters.activeNetwork;
    const web3 = state.web3.instance;
    const userAddr = state.web3.address

    if (!activeNetwork) {
      await sleep(500);
      return await dispatch("bidToProject");
    }

    const PrimaryContract = Primary(web3, activeNetwork.contracts.primary)
    await dispatch('genericErc20Approval', {
      spendAmount: amount,
      tokenAddress: tokenAddress,
      delegateAddress: activeNetwork.contracts.primary
    })
    await PrimaryContract.methods.bid(projectID, leases[0], leases[1], amount, tokenAddress)
      .send({ from: userAddr })
    dispatch('getActiveAuctionUser')
    dispatch('getCellInfo')
  },

  async approveProject({ dispatch }, { active, projectID }) {
    await axios.post(`${API_URL}/approveProject`, {projectID})
    if (active == 1)
      dispatch("getActiveAuctionAdmin");
    else
      dispatch("getActiveFutureAdmin");
  },

  async declineProject({ dispatch }, { active, projectID }) {
    await axios.post(`${API_URL}/declineProject`, {projectID})
    if (active == 1)
      dispatch("getActiveAuctionAdmin");
    else
      dispatch("getActiveFutureAdmin");
  },

  async blockProject({ dispatch }, { isActive, applicant, returnFund }) {
    const activeNetwork = getters.activeNetwork;
    const web3 = state.web3.instance;
    const userAddr = state.web3.address

    if (!activeNetwork) {
      await sleep(500);
      return await dispatch("applyProject");
    }
    const PrimaryContract = Primary(web3, activeNetwork.contracts.primary)
    await PrimaryContract.methods.blockParticipant(isActive, applicant, returnFund).send({ from: userAddr })

    dispatch("getActiveAuctionInfo");
  },

  async createActiveAuction({ commit, dispatch, getters, state }, { maxRange, minimalCellSlotPrice }) {
    
    await axios.post(`${API_URL}/createActiveAuction`, { maxRange, minimalCellSlotPrice });
    dispatch("getActiveAuctionAdmin");
  },

  async createFutureAuction({ commit, dispatch, getters, state }, { maxRange, minimalCellSlotPrice }) {
    const activeNetwork = getters.activeNetwork;
    const web3 = state.web3.instance;
    const userAddr = state.web3.address

    if (!activeNetwork) {
      await sleep(500);
      return await dispatch("createFutureAuction");
    }
    const PrimaryContract = Primary(web3, activeNetwork.contracts.primary)
    await PrimaryContract.methods.createFutureAuction(maxRange, minimalCellSlotPrice).send({ from: userAddr })

    dispatch("getFutureAuctionInfo");
  },

  async startAuction({ commit, dispatch, getters, state }) {
    await axios.post(`${API_URL}/startAuction`)

    dispatch("getActiveAuctionAdmin");
  },

  async finishAuction({ commit, dispatch, getters, state }) {
    await axios.post(`${API_URL}/finishAuction`)
    dispatch("getActiveAuctionInfo");
  },

  async selectWinnerAuction({ commit, dispatch, getters, state }) {
    const activeNetwork = getters.activeNetwork;
    const web3 = state.web3.instance;
    const userAddr = state.web3.address

    if (!activeNetwork) {
      await sleep(500);
      return await dispatch("selectWinnerAuction");
    }
    const PrimaryContract = Primary(web3, activeNetwork.contracts.primary)
    await PrimaryContract.methods.selectWinner().send({ from: userAddr })

    dispatch("getActiveAuctionInfo")
    dispatch('getActiveParticipants')
  },

  async getWinners({ commit, dispatch, getters, state }) {
    let winners = await axios.get(`${API_URL}/getWinners`)
    console.log('winners: ', winners.data)
    commit('SET_WINNERS', winners.data)
  },
  
  async getPassedAuctions({ commit, dispatch, getters, state }) {
    let passedAuctions = await axios.get(`${API_URL}/getPassedAuctions`)
    console.log('passedAuctions: ', passedAuctions.data)
    commit('SET_PASSED_AUCTIONS', passedAuctions.data)
  },

  async addApprovedParticipant({ commit, dispatch, getters, state }, { auctionID, info }) {
    await axios.post(`${API_URL}/addApproveProject`, {
      auctionID, 
      projectName: info.projectName, 
      crowdloan: info.projectType, 
      st_range: info.leases[0],
      end_rane: info.leases[1],
      referenceUrl: info.url,
      tokenAddr: info.tokenAddress
    });

    // await PrimaryContract.methods.createApprovedParticipant(isActive, info.owner, info.projectName,
    //   info.projectType, info.leases[0], info.leases[1], info.url, info.hasToken, info.tokenName, info.maxSupply,
    //   info.maxRewards, info.scorePerToken)
    //   .send({ from: userAddr })
    // if (isActive == 0)
    //   dispatch("getActiveAuctionInfo")
    // else
    //   dispatch("getFutureAuctionInfo")
  },

  async addBidToken({ commit, dispatch, getters, state}, param) {
    await axios.post(`${API_URL}/token`, param);
  },

  async getBidTokens({ commit }) {
    let bidTokens = await axios.get(`${API_URL}/token`)
    console.log('bidtokens: ', bidTokens.data)
    commit('SET_BID_TOKENS', bidTokens.data)
  },

  async editBidToken({ commit }, tokenID, param) {
    await axios.put(`${API_URL}/token/${tokenID}`, [param]);

  },

  async deleteBidToken({ commit }, tokenID) {
    await axios.delete(`${API_URL}/token/${tokenID}`);
  }
}