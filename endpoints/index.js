export const endpoints = {
  wallet: {
    connect: '/?method=Connect',
    wallets: '/?method=GetWallets',
    wallet_data: '/?method=GetDataWallet',
  },
  project: {
    create: 'projects/applications',
    search: 'projects/search',
  },
  auction: {
    list: 'auctions/list-full',
  },
  static: {
    static_pages: 'pages/menu',
    page_by_slug: '{:slug}',
  },
}
