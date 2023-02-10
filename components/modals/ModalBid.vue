<template>
    <div class="modal-overlay" @click="$emit('close')">
      <div class="modal-window" @click.stop>
        <header>
          <slot name="header"></slot>
        </header>
        <main>
          
        </main>
        <footer>
          <slot name="footer"></slot>
        </footer>
      </div>
    </div>
  </template>
  <script>

  </script>   
  
  <style>
  
  .modal-body{
    margin-left: 15px;
  }
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .modal-window {
    background: #fff;
    border-radius: 10px;
    box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
    padding: 0px;
    margin-top: 30px;
    width: 456px;
    height: 857px;
    background: #262127;
    border: 1px solid #484349;
    border-radius: 16px;
  }
  
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0px;
  }
  
  footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    margin-top: 20px;
  }
  </style>
  
  <style lang="sass" scoped>
  @import "/assets/utilities/_component-variables.sass"
  
  $color: #ffffff
  
  .modal-card-body
    padding: 22px 24px 24px 24px
    background: #262127
    border-bottom: 4px solid #2D176A
    color: #ffffff
    border-radius: 0px
    @include size(100%, 100%)
  
  
  .modal-card-head
    padding: $margin $margin * 2.3
    
    color: #FFF
    border-bottom: 4px solid #2D176A
    border-radius: 0px
  
  .modal-card-foot
    background: #080025
    padding-right: $margin * 2.3
    justify-content: flex-end
    border: none
    border-radius: 0px
  
  .message
    margin-top: $margin
    background: #2D176A
    border: none
    color: #fff
    padding: 1.25em 1.5em
    h5
      margin-bottom: $margin
      color: #CE1C58
  
  
    
  </style>
  