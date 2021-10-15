import BigNumber from "bignumber.js";
import ExponentialBackoff from "../../factories/ExponentialBackoff";
import ERC20 from "../../factories/web3/ERC20";
import Primary from "../../factories/web3/Primary";
import Participant from "~/factories/web3/Participant";
import Web3Modal from "../../factories/web3/Web3Modal";

export default {
  async init({commit, dispatch, getters, state}, reset = false) {
    try {
      if (state.web3 && state.web3.isConnected && !reset) return;
      commit("SET_INIT_LOADING", true);
      const { provider, web3 } = await Web3Modal.connect();
      commit("SET_WEB3_PROVIDER", provider);
      commit("SET_WEB3_INSTANCE", web3);
      commit("SET_WEB3_IS_CONNECTED", true);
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
      const [accountAddy] = await web3.eth.getAccounts();
      commit("SET_WEB3_USER_ADDRESS", accountAddy);
      await dispatch('getCellInfo');
      await dispatch('getActiveAuctionInfo')
      await dispatch('getActiveParticipants')
    } catch(err) {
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
          unlimited ? new BigNumber(2).pow(256).minus(1).toFixed() : spendAmount
        )
        .send({ from: userAddy });
    }
  },

  async getCellInfo ({ commit, dispatch, getters, state }) {
    const activeNetwork = getters.activeNetwork;

    if (!activeNetwork) {
      await sleep(500);
      return await dispatch("getCellInfo");
    }

    const tokenAddr = activeNetwork.contracts.celltoken;
    const tokenInfo = await dispatch('getErc20TokenInfo', tokenAddr);
    commit('SET_CELL_INFO', tokenInfo);
  },

  async getActiveAuctionInfo({ commit, dispatch, getters, state }) {
    const activeNetwork = getters.activeNetwork;
    const web3 = state.web3.instance;

    if (!activeNetwork) {
      await sleep(500);
      return await dispatch("getActiveAuctionInfo");
    }

    const tokenAddr = activeNetwork.contracts.primary;
    const PrimaryContract = Primary(web3, tokenAddr);
    const activeAuction = await PrimaryContract.methods.getActiveAuction().call()
    commit('SET_ACTIVE_AUCTION', activeAuction)
  },

  async getActiveParticipants({ commit, dispatch, getters, state }) {
    const activeNetwork = getters.activeNetwork;
    const web3 = state.web3.instance;

    if (!activeNetwork) {
      await sleep(500);
      return await dispatch("getActiveParticipants");
    }

    const tokenAddr = activeNetwork.contracts.primary;
    const PrimaryContract = Primary(web3, tokenAddr);
    const addrs = await PrimaryContract.methods.getDeployedPartipants(0).call();
    const participants = await Promise.all(
      addrs.map(addr => {
      const ParticipantContract = Participant(web3, addr)
      return ParticipantContract.methods.getParticipantInfo().call()
    }))
    const res = participants.map((parti, index) => ({ ...parti, address: addrs[index]}))
    commit('SET_ACTIVE_PARTIES', res)
  },

  async applyProject({ commit, dispatch, getters, state }, {info, isActive}) {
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
    // await dispatch('genericErc20Approval', {
    //   spendAmount: amount,
    //   tokenAddress: activeNetwork.contracts.celltoken,
    //   delegateAddress: activeNetwork.contracts.primary
    // })
    console.log(isActive, info.projectName, info.projectType, info.leases[0], info.leases[1], info.url, info.hasToken, info.tokenName, info.maxSupply, info.maxRewards, info.scorePerToken)
    await PrimaryContract.methods.applyTo(isActive, info.projectName, info.projectType, info.leases[0], info.leases[1], info.url, info.hasToken, info.tokenName, info.maxSupply, info.maxRewards, info.scorePerToken)
                                  .send({ from: userAddr })
    await dispatch('getActiveParticipants')
    await dispatch('getCellInfo')
  }
}