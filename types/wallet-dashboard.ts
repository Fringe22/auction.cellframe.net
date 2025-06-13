// WALLET CONNECT
interface WalletDashboardDataConnect {
  id: string
}

export interface WalletDashboardConnect {
  data: WalletDashboardDataConnect
  errorMsg: string
  status: string
  message: string
}

// WALLET WALLETS
interface WalletDashboardWallet {
  name: string
  path: string
  status: string
}

export interface WalletDashboardWallets {
  data: WalletDashboardWallet[]
  errorMsg: string
  status: string
}

// WALLET DATA
export interface WalletData {
	address: string
	network: string
	tokens: []
}

export interface WalletWithData extends WalletDashboardWallet {
	walletData: WalletData[]
}
