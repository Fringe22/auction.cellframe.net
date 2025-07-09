import type { ProjectIntoAuction } from './project'

export const AuctionStatus = {
  'DRAFT': 1,
  'PENDING': 2,
  'MEMPOOLED': 3,
  'ACTIVE': 4,
  'COMPLETED': 5,
  'CANCELLED': 6,
} as const

export type AuctionStatus = ( typeof AuctionStatus )[keyof typeof AuctionStatus]

export interface Auction {
  auction_title: string,
  description: string,
  slot_duration: number,
  min_threshold: string,
  start_time: string,
  end_time_formal: string,
  id: number,
  auction_id: number | null,
  end_time_retro: string | null,
  status: AuctionStatus,
  total_projects: number,
  winners_count: number | null,
  winner_ids: number[] | null,
  created_at: string,
  updated_at: string,
  projects?: ProjectIntoAuction[],
}
