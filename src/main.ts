import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
// @ts-expect-error: reveal directive is implemented as JavaScript without declarations
import { reveal } from '@/directives/reveal'

createApp(App)
  .directive('reveal', reveal)
  .mount('#app')