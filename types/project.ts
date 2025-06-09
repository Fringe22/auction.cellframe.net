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

export interface ProjectForm {
  auctionId: string
  projectName: string
  siteUrl: string
  description: string
  email: string
  airdropAmount: string
  type: number
}

export interface ValidationErrors {
  auctionId?: string
  projectName?: string
  siteUrl?: string
  description?: string
  email?: string
  airdropAmount?: string
}
