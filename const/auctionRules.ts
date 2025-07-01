interface Rule {
  number: string
  text: string
  additional_text?: string
}

export const auctionRules: Rule[] = [
  {
    number: '01',
    text: 'The end of the auction is signaled by the expiration of a candle flame, which was intended to ensure that no one could know exactly when the auction would end and make the last bid.'
  },
  {
    number: '02',
    text: 'To participate, the team must fill out an application and provide the project`s name and description, website address, and the amount of tokens allocated for the airdrop. If the project wins, these tokens will be distributed among investors. If it loses, the funds will be returned to the team.'
  },
  {
    number: '03',
    text: 'CellSlots use a reward multiplier based on the token lock-up period. 1 period =  3 months (multiplier ranges from ×1 to ×8 for 1–24 months). The longer the lock-up, the higher the multiplier.',
    additional_text: 'After the auction, the funds are converted based on the chosen multiplier.'
  },
  {
    number: '04',
    text: 'In a crowdloan, any participant can place a bid by locking their $CELL tokens and receiving project tokens in return (most often governance tokens, but the specific type is determined by the project owner).',
    additional_text: 'In private offerings, only the project owner can place a bid.'
  },
  {
    number: '05',
    text: 'The auction winner gains the right to connect their project to Cellchain via Cellframe Backbone OR transfer the slot to another participant.',
    additional_text: 'When transferring the rights, the new owner must undergo verification before using the slot to deploy their project.'
  },
  {
    number: '06',
    text: 'To secure a slot for two years, a participant must gather at least 250,000 $CELL.'
  }
]
