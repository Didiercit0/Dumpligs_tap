// Remembers, for this tab's session, that the steamer scene was already played or skipped.
// Deliberately separate from the order's storage keys (`dumplings-tap-order-v1*`): clearing or
// restoring the order never touches this flag, and this flag never touches the order.
// sessionStorage is scoped to the tab, so a QR opened in a new tab is a new session.
const sceneKey = 'dumplings-tap-scene-v1'

let seenInMemory = false

function reloadedOrRevisited() {
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
  return nav?.type === 'reload' || nav?.type === 'back_forward'
}

export function sceneSeen() {
  try {
    return seenInMemory || sessionStorage.getItem(sceneKey) === '1'
  } catch {
    // Storage blocked: fall back to what the navigation itself tells us.
    return seenInMemory || reloadedOrRevisited()
  }
}

export function markSceneSeen() {
  seenInMemory = true
  try {
    sessionStorage.setItem(sceneKey, '1')
  } catch {
    // The menu keeps working; the scene may play again on the next load.
  }
}
