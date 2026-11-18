declare global {
  interface Window {
    gtag: (...args: unknown[]) => void
  }
}

function analyticsConsented(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const raw = window.localStorage.getItem('cookie-preferences')
    if (!raw) return false
    return JSON.parse(raw)?.analytics === true
  } catch {
    return false
  }
}

export function trackEvent(
  name: string,
  paramsOrCategory?: Record<string, string | number | boolean> | string,
  label?: string,
  value?: number
): void {
  if (typeof window === 'undefined') return
  if (!window.gtag) return
  if (!analyticsConsented()) return

  let params: Record<string, string | number | boolean> = {}
  if (typeof paramsOrCategory === 'object' && paramsOrCategory !== null) {
    params = paramsOrCategory
  } else if (typeof paramsOrCategory === 'string') {
    params.event_category = paramsOrCategory
    if (label !== undefined) params.event_label = label
    if (value !== undefined) params.value = value
  }

  window.gtag('event', name, params)
}

export function trackEmailCapture(source: string): void {
  trackEvent('email_capture', { source })
}
