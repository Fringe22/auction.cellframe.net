export interface Project {
  id: number,
  name: string,
  description: string,
  image: string,
  link: string,
  total_score: string,
  last_score: number,
  range: string,
  bidder: string,
  crowdloan: boolean,
  contract: string,
  token_name: string,
  max_supply: number,
  score_per_token: number,
  url: string,
}

export const ParticipationType = {
  CROWDLOAN: 1,
  PRIVATE: 2,
} as const

export type ParticipationType = ( typeof ParticipationType )[keyof typeof ParticipationType]

export interface ProjectForm {
  project_name: string,
  site_url: string,
  project_description: string,
  participation_type: ParticipationType,
  airdrop_amount: string | number,
  airdrop_token_symbol: string,
  contact_email: string,
  requested_slot_duration: number,
  logo_file?: File | null,
}

export interface ProjectSearch {
  project_name: string,
  site_url: string,
  project_description: string,
  participation_type: ParticipationType,
  airdrop_amount: number,
  airdrop_token_symbol: string,
  contact_email: string,
  project_id: number | null,
  auction_id_fk: number | null,
  status: number,
  request_timestamp: string,
  total_votes_sum: number,
  logo_url: string,
  status_display_name: string,
}

export interface ProjectIntoAuction {
  project_name: string,
  site_url: string,
  project_description: string,
  participation_type: ParticipationType,
  airdrop_amount: number,
  airdrop_token_symbol: string,
  contact_email: string,
  logo_url: string,
  id: number,
  project_id: number | null,
  auction_id_fk: number,
  status: number,
  request_timestamp: string,
  total_votes_sum: number,
  status_display_name: string,
}
