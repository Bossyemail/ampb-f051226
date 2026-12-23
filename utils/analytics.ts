// Analytics utility — delegates to the consent-gated implementation in lib/analytics.ts
import { trackEvent as _trackEvent } from '@/lib/analytics'

// Track custom events (consent-gated via lib/analytics)
export const trackEvent = (action: string, category: string, label?: string, value?: number) => {
  _trackEvent(action, category, label, value)
};

// Track video interactions
export const trackVideoEvent = (action: 'play' | 'pause' | 'complete', videoId: string) => {
  trackEvent(action, 'video', videoId);
};

// Track button clicks
export const trackButtonClick = (buttonName: string, location: string) => {
  trackEvent('click', 'button', `${buttonName}_${location}`);
};

// Track scroll depth
export const trackScrollDepth = (depth: number) => {
  trackEvent('scroll', 'engagement', 'scroll_depth', depth);
};

// Track form interactions
export const trackFormInteraction = (action: 'start' | 'complete' | 'error', formName: string) => {
  trackEvent(action, 'form', formName);
};

// Track time on page
export const trackTimeOnPage = (seconds: number) => {
  trackEvent('timing_complete', 'engagement', 'time_on_page', seconds);
};

// Track CTA interactions
export const trackCTA = (ctaName: string, location: string) => {
  trackEvent('click', 'cta', `${ctaName}_${location}`);
};

// Track feature interactions
export const trackFeatureView = (featureName: string) => {
  trackEvent('view', 'feature', featureName);
};
