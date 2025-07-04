import { useAxiosInstance } from '~/composables/useAxios.js'
import { endpoints } from '~/endpoints/index.js'

import type { Auction, AuctionStatus } from '~/types/auction'

const instance = useAxiosInstance

export const fetchAuctionList = async ( query: AuctionStatus ): Promise<Auction[]> => {
  const response = await instance().get( endpoints.auction.list, {
    params: {
      status: query,
    }
  } )

  return response.data
}
