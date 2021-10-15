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

  activeAuction: {
    auctionState: 0,
    maxRange: 0,
  },

  activeParticipants: [],

  eth: {
    networks: [
      {
        name: "Ethereum Ropsten",
        short_name: "eth",
        chain: "ETH",
        network: "ropsten",
        chain_id: 3,
        network_id: 3,
        explorer_url: "https://ropsten.etherscan.io",
        rpc_url: "https://ropsten.infura.io/v3/%API_KEY%",
        blocks_per_day: 6450,
        native_currency: {
          symbol: "ETH",
          name: "Ethereum",
          decimals: 18,
          contractAddress: "",
          balance: "",
        },
        contracts: {
          primary: "0x57c675e5cebec0e6c2A456545eAf7e0e2C4CF05b",
          cellslot: "0xa22f7A12bBd1BB43e3c7BdBc08A8ECA33DEB54eE",
          celltoken: "0xEE15815dbc19cea2811F87318a535078f4430E0e",
        },
        buy: {
          link:
            "https://app.uniswap.org/#/swap?outputCurrency=0x025c9f1146d4d94f8f369b9d98104300a3c8ca23",
          img: "img/uniswap.png",
          text: "Uniswap",
        },
      },
      {
        name: "Ethereum Mainnet",
        short_name: "eth",
        chain: "ETH",
        network: "mainnet",
        chain_id: 1,
        network_id: 1,
        explorer_url: "https://etherscan.io",
        rpc_url: "https://mainnet.infura.io/v3/%API_KEY%",
        blocks_per_day: 6450,
        native_currency: {
          symbol: "ETH",
          name: "Ethereum",
          decimals: 18,
          contractAddress: "",
          balance: "",
        },
        contracts: {
          primary: "0xd8CB0cf6bA6FEf670ad3958D91a05b2069aC9C8b",
          cellslot: "0x06af6474e24986E6B9e32F465BF67F6c3Cd10660",
          celltoken: "0x26c8AFBBFE1EBaca03C2bB082E69D0476Bffe099",
        },
        buy: {
          link:
            "https://app.uniswap.org/#/swap?outputCurrency=0x025c9f1146d4d94f8f369b9d98104300a3c8ca23",
          img: "img/uniswap.png",
          text: "Uniswap",
        },
      },
    ]
  }
})
