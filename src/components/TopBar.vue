<template>
  <div class="app-header">
    <div class="logo">
      <a href="https://auction.cellframe.net"><img src="../assets/logo/cellframe-logo.svg" alt=""></a>
    </div>

    <div data-connect="" class="buttons">
      <button data-connect="" type="button" class="button">
        <span>
        Connect Wallet
        </span>
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TopBar',
  data () {
    return {
      msg: 'Welcome to Your Vue.js App'
    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.app-header {
  padding: 16px 32px 16px 36px;
  margin: 0;
  width: 100%;
  top: 0;
  left: 0;
  z-index: 1;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  max-width: -webkit-fill-available;
}

/* HEADER */
.logo{
    width: auto;
    max-width: none;
    height: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
}

.buttons:last-child {
    margin-bottom: -.5rem;
}
.buttons {
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
}
.buttons .button {
    margin-bottom: .5rem;
}

.button {
    font-family: blinker,sans-serif;
    position: relative;
    padding: 0 24px;
    min-height: 50px;
    font-size: 1.1em;
    border: 0;
    color: #fff;
    background: #ea004f;
    cursor: pointer;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    text-align: center;
    white-space: nowrap;
}

.button:hover {
    background: #ce1c58;
}
</style>
