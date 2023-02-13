<template>
  <div class="body">
    <app-header />
    <section class="app-content">
      <div class="flex-container">
        <Nuxt />
        <div class="rules">
          <h2>Rules</h2>
          <ol>
            <li>
              <p>The end of the auction is signaled by the expiration of a candle flame, which was intended to ensure that no one could know exactly when the auction would end and make the last bid.</p>
            </li>
            <li>
              <p>Anyone can register their project to participate in our Cellslot auction. Required are project name, briefing, website, and 1000 CELL tokens deposit (returns after win or loss in an auction).</p>
            </li>
            <li>
              <p>CellSlots have a range between 1 and 8. Each range point equals to 3 month.</p>
            </li>
            <li>
              <p>For example, if Alice bids 100 CELL on range 1-3, it gives 300 scores, Bob bids 200 CELL on range 1-1, and it gives him 200 scores. Joe bids 50 CELL on 1-8 range, and it gives 400 scores, so Joe won.</p>
            </li>
            <li>
              <p>A project could be crowdloan or private. In the case of crowdloan, everybody can bid on it, receiving project tokens (usually governance, but that’s up to the project’s owner) for locking their CELL tokens in. If it is a private bid, only the owner can bid.</p>
            </li>
            <li>
              <p>Winner gets CellSlot NFT with a unique number. Its number can then be used to connect CellChain to the Cellframe Backbone or resell it. If this is the case and the new owner wants to use it to include their project on the backbone, they must pass the review of the Cellframe team or the Cellframe Governance.</p>
            </li>
            <li>
              <p>To get a slot for two years, the participant must collect at least 250.000 CELL.</p>
              <p>Minimal is 3 month period (31.250 CELL).</p>
              <p>All this time, CELL will be locked.</p>
            </li>
          </ol>
        </div>
        
      </div>
      
    </section>
  <app-footer />
  </div>
</template>

<script>
import AppFooter from '~/components/AppFooter.vue'
import AppHeader from '~/components/AppHeader.vue'
export default {
  name: 'CellAuction',
  components: {
    AppHeader, AppFooter
  },
  
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style lang="sass">

@import "/assets/utilities/_component-variables.sass"

.w100
  width: 100%
.flex
  display: flex
.flex--col
  flex-direction: column
.flex--center
  align-items: center
.flex-jc-c
  justify-content: center
.flex-jc-sb
  justify-content: space-between
.flex-jc-end
  justify-content: flex-end

.body
  background: radial-gradient(37.16% 37.16% at 50% 23.57%, #2C242E 0%, #171318 100%)

.app-content
  .flex-container
    @include flexbox(column, center, center)
    margin: auto
    .rules
      width: 100%
      max-width: 900px
      padding-top: 9.5%
      padding-right: 22px
      h2
        padding-left: 20px
        text-align: center
        margin: 0 0 42px
        font-family: 'Blinker'
        font-style: normal
        font-weight: 700
        font-size: 40px
        line-height: 56px
        color: #FFFFFF
      ol
        width: 100%
        max-width: 680px
        margin: 0 auto

        li
          counter-increment: index
          display: flex
          flex-direction: column
          margin: 0 0 8px 0px
          font-family: 'Blinker'
          font-style: normal
          font-weight: 400
          font-size: 16px
          line-height: 28px
          color: #E2E2E2
          &:before
            content: counters(index, ".", decimal-leading-zero)
            position: absolute
            font-family: 'Blinker'
            font-style: normal
            font-weight: 700
            font-size: 32px
            line-height: 40px
            color: #C1BCC4
            
          p
            margin: 0 0 24px
            padding: 0 0 0 45px

</style>
