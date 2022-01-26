export default () => ({
  initLoading: false,
  activeNetwork: '',

  web3: {
    instance: null,
    isConnected: false,
    chainId: null,
    provider: null,
    address: "",
    mainCurrencyBalance: ""
  },

  cellTokenInfo: {
    address: "",
    name: "",
    symbol: "",
    decimals: '18',
    userBalance: "",
  },

  activeAuctionUser: {
    auctionState: 0,
    maxRange: 0,
    minScore: 0,
    applicants: []
  },

  futureAuctionUser: {
    auctionState: 0,
    maxRange: 0,
    minScore: 0,
    project: []
  },

  activeAuctionAdmin: {
    auctionState: 0,
    maxRange: 0,
    minScore: 0,
    applicants: []
  },

  futureAuctionAdmin: {
    auctionState: 0,
    maxRange: 0,
    minScore: 0,
    project: []
  },
  passedAuctions: [],
  winners: [],
  bidTokens: [],
  claimFunds: [],

  eth: {
    networks: [
      {
        name: "Ethereum Rinkeby",
        short_name: "Rinkeby",
        chain: "ETH",
        network: "rinkeby",
        chain_id: 4,
        network_id: 4,
        contracts: {
          primary: "0x094cAf3B14a51525BE600931E1Ab92d9B20eFcf7",
          cellslot: "0xFaBfD6212e54431D453AB24fA5BE934E4105a3e3",
          celltoken: "0x0F6f1C32642cAC8d865FAF4e2ea87996f95515Cc"
        }
      },
      {
        name: "BSC Testnet",
        short_name: "BSC Testnet",
        chain: "BSC",
        network: "bsctestnet",
        chain_id: 97,
        network_id: 97,
        contracts: {
          primary: "0xFaCBb7Aff228D6DBe14f02568F3d974CF57EAb44",
          cellslot: "0xFaBfD6212e54431D453AB24fA5BE934E4105a3e3",
          celltoken: "0xEE15815dbc19cea2811F87318a535078f4430E0e"
        }
      },
      {
        name: "Ethereum Mainnet",
        short_name: "eth",
        chain: "ETH",
        network: "mainnet",
        chain_id: 1,
        network_id: 1,
        contracts: {
          primary: "0xd8CB0cf6bA6FEf670ad3958D91a05b2069aC9C8b",
          cellslot: "0x06af6474e24986E6B9e32F465BF67F6c3Cd10660",
          celltoken: "0x26c8AFBBFE1EBaca03C2bB082E69D0476Bffe099",
        },
      },
      {
        name: "BSC Mainnet",
        short_name: "bsc",
        chain: "BSC",
        network: "mainnet",
        chain_id: 56,
        network_id: 56,
        contracts: {
          primary: "0xd8CB0cf6bA6FEf670ad3958D91a05b2069aC9C8b",
          celltoken: "0xf3e1449ddb6b218da2c9463d4594ceccc8934346",
        },
      },
    ]
  }
})
