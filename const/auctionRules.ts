interface Rule {
  number: string
  text: string
  additional_text?: string
}

export const auctionRules: Rule[] = [
  {
    number: '01',
    text:
      'The end of the auction is signaled by the expiration' +
      ' of a candle flame, which was intended to ensure that no ' +
      'one could know exactly when the auction would end and make the last bid.',
  },
  {
    number: '02',
    text:
      'Anyone can register their project to participate in our Cellslot auction. ' +
      'Required are project name, briefing, website, and 1000 CELL tokens deposit ' +
      '(returns after win or loss in an auction).',
  },
  {
    number: '03',
    text: 'CellSlots have a range between 1 and 8. Each range point equals to 3 month.',
    additional_text:
      'For example, if Alice bids 100 CELL on range 1-3, it gives 300 scores,' +
      ' Bob bids 200 CELL on range 1-1, and it gives him 200 scores. Joe bids 50 CELL' +
      ' on 1-8 range, and it gives 400 scores, so Joe won.',
  },
  {
    number: '04',
    text:
      'A project could be crowdloan or private. In the case of crowdloan, everybody' +
      ' can bid on it, receiving project tokens (usually governance, but that’s up to the' +
      ' project’s owner) for locking their CELL tokens in. If it is a private bid, only the owner can bid.',
  },
  {
    number: '05',
    text:
      'Winner gets CellSlot NFT with a unique number. Its number can then be used to' +
      ' connect CellChain to the Cellframe Backbone or resell it. If this is the case and' +
      ' the new owner wants to use it to include their project on the backbone, they must ' +
      'pass the review of the Cellframe team or the Cellframe Governance.',
  },
  {
    number: '06',
    text:
      'To get a slot for two years, the participant must collect at least 250.000 CELL. ' +
      'Minimal is 3 month period (31.250 CELL).All this time, CELL will be locked.',
  },
]
