<template>
  <div id="app">
    <top-bar />
    <router-view />
  </div>
</template>

<script>
import TopBar from '@/components/TopBar.vue'

export default {
  name: 'App',
  components: {
    TopBar
  }
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Blinker:wght@400;600&display=swap');

body {
  background: radial-gradient(circle, #65113f -115%, #070024 100%);
}
#app {
  font-family: 'Blinker', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  /* text-align: center; */
  color: #fff;
}
</style>
