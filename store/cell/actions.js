import BigNumber from "bignumber.js";
import ExponentialBackoff from "../../factories/ExponentialBackoff";
import ERC20 from "../../factories/web3/ERC20";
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

    unlimited = unlimited === false ? false : true;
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

  async getCellInfo ({ commit, dispatch, getters, state }) {
    const activeNetwork = getters.activeNetwork;

    if (!activeNetwork) {
      await sleep(500);
      return await dispatch("getCellInfo");
    }

    const tokenAddr = activeNetwork.contracts.celltoken;
    const tokenInfo = await dispatch('getErc20TokenInfo', tokenAddr);
    commit('SET_CELL_INFO', tokenInfo);
  }
}