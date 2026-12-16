import { registerSW as registerVitePWA } from 'virtual:pwa-register'

export function registerSW() {
  if ('serviceWorker' in navigator) {
    const updateSW = registerVitePWA({
      onNeedRefresh() {
        if (confirm('New version available. Reload to update?')) {
          updateSW(true)
        }
      },
      onOfflineReady() {
        console.log('App ready to work offline')
      },
    })
  }
}