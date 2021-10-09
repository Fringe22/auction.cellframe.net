import Vue from 'vue'
import Router from 'vue-router'
import ContentView from '@/components/ContentView'
import AdminView from '@/components/AdminView'

Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '/',
      name: 'Home',
      component: ContentView
    },
    {
      path: '/admin',
      name: 'Admin',
      component: AdminView
    }
  ]
})
