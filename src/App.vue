<template>
  <div id="app">
    <top-bar />
    <content-view />
  </div>
</template>

<script>
import TopBar from '@/components/TopBar.vue'
import ContentView from '@/components/ContentView.vue'
export default {
  name: 'App',
  components: {
    TopBar,
    ContentView
  }
}
</script>

<style>
body {
  background: radial-gradient(circle, #65113f -115%, #070024 100%);
}
#app {
  font-family: "Avenir", Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  /* text-align: center; */
  color: #fff;
}
</style>
