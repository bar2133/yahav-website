import { useSyncExternalStore } from 'react'
import { nav } from './content.js'

// Tiny hash router: #/ (home), #/about, #/plans.
// Hash-based so the site works on any static host with no server rewrites.
// 'accessibility' is a page without a tab (linked from the footer)
const ROUTE_IDS = [...nav.map((item) => item.id), 'accessibility']

export const hrefFor = (id) => (id === 'home' ? '#/' : `#/${id}`)

function readRoute() {
  const id = window.location.hash.replace(/^#\/?/, '').split(/[?#]/)[0]
  return ROUTE_IDS.includes(id) ? id : 'home'
}

function subscribe(onChange) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

export function useRoute() {
  return useSyncExternalStore(subscribe, readRoute, () => 'home')
}
