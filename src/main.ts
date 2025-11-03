import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { createHead } from '@vueuse/head'
import 'vue3-toastify/dist/index.css'

import App from './App.vue'
import router from './router'
import './global.css'
import { logger } from './lib/logger'

// Initialize Pinia with persistence
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

// Initialize Head (Unhead) for SEO and Meta tags
const head = createHead()

// Create Vue app
const app = createApp(App)

// Register plugins
app.use(pinia)
app.use(router)
app.use(head)

// Global error handler
app.config.errorHandler = (err, instance, info) => {
  logger.error('Vue App', 'Global error', { error: err, instance, info })
  console.error('Global error:', err, info)
}

// Global warning handler
app.config.warnHandler = (msg, instance, trace) => {
  if (import.meta.env.DEV) {
    logger.warn('Vue App', msg, { instance, trace })
  }
}

// Mount app
app.mount('#app')

// Log app initialization
if (import.meta.env.DEV) {
  logger.log('App', 'Application initialized', {
    mode: import.meta.env.MODE,
    version: import.meta.env.VITE_APP_VERSION || '1.0.0',
  })
}
