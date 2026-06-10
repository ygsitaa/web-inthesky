import { ref, computed } from 'vue'

// ── WMO Weather Code → Effect Mapping ────────────────────────────
// See https://open-meteo.com/en/docs for WMO code reference
const WMO_EFFECT_MAP = {
  // Clear / Mainly clear
  0: 'clear',
  1: 'clear',
  // Partly cloudy, Overcast
  2: 'clear',
  3: 'clear',
  // Fog, Depositing rime fog
  45: 'clear',
  48: 'clear',
  // Drizzle (light, moderate, dense)
  51: 'rain',
  53: 'rain',
  55: 'rain',
  // Freezing drizzle
  56: 'rain',
  57: 'rain',
  // Rain (slight, moderate, heavy)
  61: 'rain',
  63: 'rain',
  65: 'rain',
  // Freezing rain
  66: 'rain',
  67: 'rain',
  // Snow (slight, moderate, heavy)
  71: 'snow',
  73: 'snow',
  75: 'snow',
  // Snow grains
  77: 'snow',
  // Rain showers (slight, moderate, violent)
  80: 'rain',
  81: 'rain',
  82: 'rain',
  // Snow showers (slight, heavy)
  85: 'snow',
  86: 'snow',
  // Thunderstorm (slight/moderate, with hail)
  95: 'thunderstorm',
  96: 'thunderstorm',
  99: 'thunderstorm',
}

function mapWeatherCodeToEffect(code) {
  return WMO_EFFECT_MAP[code] ?? 'clear'
}

// ── Shared reactive state (singleton) ────────────────────────────
const weatherEffect = ref('clear')
const manualWeatherEffect = ref(null)
const isLoading = ref(false)
const locationName = ref('')

const activeEffect = computed(() => {
  return manualWeatherEffect.value ?? weatherEffect.value
})

// ── Geolocation ──────────────────────────────────────────────────

/**
 * Try browser Geolocation API first, then fall back to IP-based services.
 * Returns { latitude, longitude } or null.
 */
async function getUserLocation() {
  // 1. Try browser geolocation
  const browserCoords = await getBrowserLocation()
  if (browserCoords) return browserCoords

  // 2. Fallback: ipapi.co
  try {
    const res = await fetch('https://ipapi.co/json/')
    if (res.ok) {
      const data = await res.json()
      if (data.latitude && data.longitude) {
        locationName.value = data.city || ''
        return { latitude: data.latitude, longitude: data.longitude }
      }
    }
  } catch {
    // Silent fallthrough to next provider
  }

  // 3. Fallback: ip-api.com
  try {
    const res = await fetch('http://ip-api.com/json/')
    if (res.ok) {
      const data = await res.json()
      if (data.lat && data.lon) {
        locationName.value = data.city || ''
        return { latitude: data.lat, longitude: data.lon }
      }
    }
  } catch {
    // All providers failed
  }

  return null
}

function getBrowserLocation() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(null)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        })
      },
      () => {
        // User denied or error
        resolve(null)
      },
      {
        enableHighAccuracy: false,
        timeout: 8000,
        maximumAge: 300000, // 5 minutes cache
      }
    )
  })
}

// ── Weather Fetching ─────────────────────────────────────────────

async function fetchWeather(latitude, longitude) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=weather_code&timezone=auto`

  const res = await fetch(url)
  if (!res.ok) throw new Error(`Open-Meteo responded with ${res.status}`)

  const data = await res.json()
  return data.current?.weather_code ?? 0
}

// ── Session Caching ──────────────────────────────────────────────

const CACHE_KEY = 'weather-data'

function getCachedWeather() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function setCachedWeather(effect, location) {
  try {
    sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ effect, location, timestamp: Date.now() })
    )
  } catch {
    // sessionStorage unavailable — proceed without caching
  }
}

// ── Init ─────────────────────────────────────────────────────────

async function initWeather() {
  // Check cache first
  const cached = getCachedWeather()
  if (cached) {
    weatherEffect.value = cached.effect
    locationName.value = cached.location || ''
    return
  }

  isLoading.value = true

  try {
    const coords = await getUserLocation()

    if (!coords) {
      weatherEffect.value = 'clear'
      return
    }

    const weatherCode = await fetchWeather(coords.latitude, coords.longitude)
    const effect = mapWeatherCodeToEffect(weatherCode)

    weatherEffect.value = effect
    setCachedWeather(effect, locationName.value)
  } catch {
    weatherEffect.value = 'clear'
  } finally {
    isLoading.value = false
  }
}

// ── Manual Override ──────────────────────────────────────────────

function setManualWeather(effect) {
  if (effect === null || effect === 'auto') {
    manualWeatherEffect.value = null
  } else {
    manualWeatherEffect.value = effect
  }
}

// ── Public API (composable) ──────────────────────────────────────

export function useWeather() {
  return {
    weatherEffect,
    manualWeatherEffect,
    activeEffect,
    isLoading,
    locationName,
    initWeather,
    setManualWeather,
  }
}
