<template>
  <div>
    <app-header />
    <section class="app-content">
      <div class="flex-container">
        <h2 class="gf">Cellslot auctions</h2>
        <Nuxt />
        <div class="rules">
          <h2 class="gf">Rules</h2>
          <ol>
            <li>
              <p>Anyone can register their project to participate in auctions after submitting the name of the project, a short briefing, project website, and a refundable deposit of 1000 CELL tokens.</p>
            </li>
            <li>
              <p>In order to participate, projects must choose a range between 1 and 8 so as to allow a flexible and feasible lease duration of their own liking. Each range point equals a lease duration of 3 months. E.g. a range point of 1 stands for 3 months, 2 for 6 months and so on up to 8 which means 24 months.</p>
            </li>
            <li>
              <p>If project A bids 100 CELL on range 1-3, project B bids 200 CELL on range 1-1 and project C bids 50 CELL on range 1-8, their scores would be 300, 200 and 400 respectively. The project with highest score (project C in this scenario) wins the auctions.</p>
            </li>
            <li>
              <p>For a winner to occupy a CellSlot, the project must lock CELL tokens for the entire lease duration. Submitting 31,250 tokens will award a CellSlot for 3 months which is the minimum awarded lease duration. This duration can be increased by whole number multiples upto 24 months by submitting 250,000 tokens.</p>
            </li>
            <li>
              <p>These locked Cell tokens could be submitted by the project privately (where only the project owner can bid during auctions) or after collection via a crowdloan (where anyone is allowed to bid).</p>
            </li>
            <li>
              <p>Winner gets a CellSlot NFT with a random but unique number, that can then be used to connect the CellChain to the Cellframe backbone.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import AppHeader from '~/components/AppHeader.vue'
export default {
  name: 'CellAuction',
  components: {
    AppHeader
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style lang="sass" scoped>
@import "/assets/utilities/_component-variables.sass"

.app-content
  .flex-container
    @include flexbox(column, center, center)
    margin: auto
    h2
      font-size: 48px
      text-transform: uppercase
      margin: 0 auto 64px
      color: #a4a3c0
      +mobile
        font-size: 32px
        margin: 0 auto 48px
    .rules
      width: 100%
      max-width: 680px
      // padding: 0 0 0 64px
      ol
        position: relative
        width: 100%
        max-width: 680px
        margin: 0 auto!important
        // border-width: 0 0 0 4px
        // border-style: solid
        // border-image: linear-gradient(180deg, #A361FF 0%, #9580FF 37%, #80EFFD 65%, #DBFF71 86%, #FFFF53 100%) 1 100%
        li
          counter-increment: index
          display: flex
          flex-direction: column
          &:last-child
            p
              margin: 0
          &:before
            content: counters(index, ".", decimal-leading-zero)
            font-size: 24px
            line-height: initial
            font-weight: bold
            position: absolute
            left: -16px
            color: #a4a3c0
            background-image: linear-gradient(180deg, #A361FF 0%, #9580FF 37%, #80EFFD 65%, #DBFF71 86%, #FFFF53 100%)
            background-attachment: fixed
            -webkit-background-clip: text
            -moz-background-clip: text
            -webkit-text-fill-color: transparent
            -moz-text-fill-color: transparent
          p
            margin: 0 0 32px
            padding: 0 0 0 32px
      +mobile
        ol
          li
            &:before
              left: -8px
            p
              margin: 0 0 24px
              padding: 0 0 0 26px

</style>
