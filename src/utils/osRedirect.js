import { APP_DOWNLOAD_URLS } from '../config/appLinks.js'

/**
 * Detect user operating system from User-Agent Client Hints and standard UA/platform signals.
 * Checks Android before Linux, Windows before touch heuristics, and iPadOS before macOS.
 * Never relies on viewport or screen dimensions.
 */
export function detectOperatingSystem(env) {
  const nav = env ?? (typeof navigator !== 'undefined' ? navigator : null)
  const doc = typeof document !== 'undefined' ? document : null
  if (!nav) return 'unknown'

  const ua = String(nav.userAgent || '')
  const platform = String(nav.userAgentData?.platform || nav.platform || '')
  const maxTouchPoints = Number(nav.maxTouchPoints || 0)
  const hasTouchSupport =
    maxTouchSupport(nav, maxTouchPoints, doc)

  // 1. Android (check before Linux because Android UAs include "Linux")
  if (/^android$/i.test(platform) || /android/i.test(ua)) {
    return 'android'
  }

  // 2. Explicit iOS devices (iPhone, iPad, iPod — including Safari, Chrome, WhatsApp, Instagram WebViews)
  if (/^ios$/i.test(platform) || /iphone|ipad|ipod/i.test(ua)) {
    return 'ios'
  }

  // 3. Windows (check before touch heuristics so Windows 2-in-1s stay Windows)
  if (/^windows$/i.test(platform) || /windows|win32|win64|wow64/i.test(ua)) {
    return 'windows'
  }

  // 4. Modern iPadOS (reports macOS-like UA or MacIntel platform with multi-touch > 1)
  const looksLikeMac =
    /^macos$/i.test(platform) ||
    /^macintel$/i.test(platform) ||
    /macintosh|mac os x/i.test(ua)

  if (looksLikeMac && (maxTouchPoints > 1 || (maxTouchPoints > 0 && hasTouchSupport))) {
    return 'ios'
  }

  // 5. macOS
  if (looksLikeMac) {
    return 'macos'
  }

  // 6. Desktop Linux (after Android & iOS checks)
  if (/^linux$/i.test(platform) || /linux|x11/i.test(ua)) {
    return 'linux'
  }

  return 'unknown'
}

function maxTouchSupport(nav, maxTouchPoints, doc) {
  if (maxTouchPoints > 1) return true
  if (doc && 'ontouchend' in doc) return true
  return Boolean(nav && 'ontouchstart' in nav)
}

const TRUSTED_STORE_HOSTS = new Set(['play.google.com', 'apps.apple.com'])

/**
 * Validate redirect targets strictly using URL parsing:
 * permits only HTTPS URLs on trusted Brainhunter app store hosts or safe same-origin paths.
 */
export function isTrustedRedirectTarget(rawTarget) {
  if (typeof rawTarget !== 'string' || !rawTarget.trim()) return false
  const trimmed = rawTarget.trim()
  if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.includes('\\')) {
    return true
  }
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' && TRUSTED_STORE_HOSTS.has(parsed.hostname.toLowerCase())
  } catch {
    return false
  }
}

/**
 * Resolve destination store URL and auto-redirect decision for a given environment.
 */
export function resolveAppDownloadTarget(env) {
  const os = detectOperatingSystem(env)
  if (os === 'android' && isTrustedRedirectTarget(APP_DOWNLOAD_URLS.playStore)) {
    return {
      os,
      store: 'playStore',
      storeName: 'Google Play',
      targetUrl: APP_DOWNLOAD_URLS.playStore,
      shouldRedirect: true,
    }
  }
  if (os === 'ios' && isTrustedRedirectTarget(APP_DOWNLOAD_URLS.appStore)) {
    return {
      os,
      store: 'appStore',
      storeName: 'Apple App Store',
      targetUrl: APP_DOWNLOAD_URLS.appStore,
      shouldRedirect: true,
    }
  }
  return {
    os,
    store: null,
    storeName: null,
    targetUrl: null,
    shouldRedirect: false,
  }
}
