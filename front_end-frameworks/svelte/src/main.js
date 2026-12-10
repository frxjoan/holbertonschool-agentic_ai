import { mount } from 'svelte'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './app.css'
import App from './App.svelte'

const target = document.getElementById('app')

if (target === null) {
  throw new Error('Élément #app introuvable dans index.html')
}

const app = mount(App, { target })
export default app
