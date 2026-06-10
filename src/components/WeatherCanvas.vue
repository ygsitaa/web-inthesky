<script setup>
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'

const props = defineProps({
  effect: {
    type: String,
    default: 'clear',
    validator: (v) => ['clear', 'rain', 'snow', 'thunderstorm'].includes(v),
  },
})

const canvasRef = ref(null)
let ctx = null
let animationId = null
let particles = []
let canvasWidth = 0
let canvasHeight = 0
let resizeObserver = null

// Lightning state (thunderstorm)
let lightningAlpha = 0
let nextLightningTime = 0

// ── Particle Factories ──────────────────────────────────────────

function createRainParticle() {
  return {
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight * -1, // start above viewport
    length: 10 + Math.random() * 15,
    speed: 4 + Math.random() * 3,
    opacity: 0.40 + Math.random() * 0.2,
    wind: 1.5, // slight horizontal drift
  }
}

function createSnowParticle() {
  return {
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight * -1,
    radius: 1.5 + Math.random() * 2.5,
    speed: 0.5 + Math.random() * 1,
    opacity: 0.3 + Math.random() * 0.3,
    wobbleSpeed: 0.005 + Math.random() * 0.01,
    wobbleAmp: 20 + Math.random() * 30,
    wobbleOffset: Math.random() * Math.PI * 2,
    time: 0,
  }
}

function createThunderstormParticle() {
  return {
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight * -1,
    length: 12 + Math.random() * 18,
    speed: 5 + Math.random() * 4,
    opacity: 0.40 + Math.random() * 0.25,
    wind: 2.5,
  }
}

// ── Particle Counts (fixed "low" intensity) ─────────────────────

const PARTICLE_COUNTS = {
  rain: 80,
  snow: 50,
  thunderstorm: 110,
}

// ── Init Particles ──────────────────────────────────────────────

function initParticles(effect) {
  particles = []
  lightningAlpha = 0
  nextLightningTime = performance.now() + 3000 + Math.random() * 5000

  const count = PARTICLE_COUNTS[effect] || 0
  for (let i = 0; i < count; i++) {
    if (effect === 'rain') {
      const p = createRainParticle()
      // Spread initial y across the full canvas so it doesn't start empty
      p.y = Math.random() * canvasHeight
      particles.push(p)
    } else if (effect === 'snow') {
      const p = createSnowParticle()
      p.y = Math.random() * canvasHeight
      particles.push(p)
    } else if (effect === 'thunderstorm') {
      const p = createThunderstormParticle()
      p.y = Math.random() * canvasHeight
      particles.push(p)
    }
  }
}

// ── Update & Draw ───────────────────────────────────────────────

function updateRain() {
  for (const p of particles) {
    p.y += p.speed
    p.x += p.wind

    if (p.y > canvasHeight) {
      p.y = -p.length
      p.x = Math.random() * canvasWidth
    }
    if (p.x > canvasWidth) {
      p.x = 0
    }
  }
}

function drawRain() {
  for (const p of particles) {
    ctx.beginPath()
    ctx.moveTo(p.x, p.y)
    ctx.lineTo(p.x + p.wind * 2, p.y + p.length)
    ctx.strokeStyle = `rgba(174, 194, 224, ${p.opacity})`
    ctx.lineWidth = 1.2
    ctx.stroke()
  }
}

function updateSnow() {
  for (const p of particles) {
    p.time += p.wobbleSpeed
    p.y += p.speed
    p.x += Math.sin(p.time + p.wobbleOffset) * p.wobbleAmp * 0.02

    if (p.y > canvasHeight + p.radius) {
      p.y = -p.radius * 2
      p.x = Math.random() * canvasWidth
    }
    if (p.x > canvasWidth + p.radius) {
      p.x = -p.radius
    } else if (p.x < -p.radius) {
      p.x = canvasWidth + p.radius
    }
  }
}

function drawSnow() {
  for (const p of particles) {
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`
    ctx.fill()
  }
}

function updateThunderstorm(now) {
  // Update rain particles (same as rain, just denser/faster)
  for (const p of particles) {
    p.y += p.speed
    p.x += p.wind

    if (p.y > canvasHeight) {
      p.y = -p.length
      p.x = Math.random() * canvasWidth
    }
    if (p.x > canvasWidth) {
      p.x = 0
    }
  }

  // Lightning flash logic — subtle (low opacity, infrequent)
  if (now >= nextLightningTime && lightningAlpha <= 0) {
    lightningAlpha = 0.08 + Math.random() * 0.07 // 8–15% opacity
    nextLightningTime = now + 4000 + Math.random() * 6000 // 4–10s interval
  }

  if (lightningAlpha > 0) {
    lightningAlpha -= 0.008 // fade out over ~10–18 frames
    if (lightningAlpha < 0) lightningAlpha = 0
  }
}

function drawThunderstorm() {
  // Draw rain
  for (const p of particles) {
    ctx.beginPath()
    ctx.moveTo(p.x, p.y)
    ctx.lineTo(p.x + p.wind * 2, p.y + p.length)
    ctx.strokeStyle = `rgba(160, 180, 210, ${p.opacity})`
    ctx.lineWidth = 1.3
    ctx.stroke()
  }

  // Draw lightning flash overlay
  if (lightningAlpha > 0) {
    ctx.fillStyle = `rgba(255, 255, 255, ${lightningAlpha})`
    ctx.fillRect(0, 0, canvasWidth, canvasHeight)
  }
}

// ── Animation Loop ──────────────────────────────────────────────

function animate(now) {
  if (!ctx) return

  ctx.clearRect(0, 0, canvasWidth, canvasHeight)

  if (props.effect === 'rain') {
    updateRain()
    drawRain()
  } else if (props.effect === 'snow') {
    updateSnow()
    drawSnow()
  } else if (props.effect === 'thunderstorm') {
    updateThunderstorm(now)
    drawThunderstorm()
  }

  animationId = requestAnimationFrame(animate)
}

function startAnimation() {
  stopAnimation()
  if (props.effect === 'clear') return
  initParticles(props.effect)
  animationId = requestAnimationFrame(animate)
}

function stopAnimation() {
  if (animationId) {
    cancelAnimationFrame(animationId)
    animationId = null
  }
  particles = []
}

// ── Canvas Sizing ───────────────────────────────────────────────

function resizeCanvas() {
  const canvas = canvasRef.value
  if (!canvas || !canvas.parentElement) return

  const parent = canvas.parentElement
  const dpr = window.devicePixelRatio || 1

  canvasWidth = parent.clientWidth
  canvasHeight = parent.clientHeight

  canvas.width = canvasWidth * dpr
  canvas.height = canvasHeight * dpr
  canvas.style.width = canvasWidth + 'px'
  canvas.style.height = canvasHeight + 'px'

  ctx = canvas.getContext('2d')
  ctx.scale(dpr, dpr)

  // Re-init particles with new dimensions
  if (props.effect !== 'clear') {
    initParticles(props.effect)
  }
}

// ── Lifecycle ───────────────────────────────────────────────────

onMounted(async () => {
  await nextTick()
  resizeCanvas()
  startAnimation()

  resizeObserver = new ResizeObserver(() => {
    resizeCanvas()
  })

  if (canvasRef.value?.parentElement) {
    resizeObserver.observe(canvasRef.value.parentElement)
  }
})

onUnmounted(() => {
  stopAnimation()
  if (resizeObserver) {
    resizeObserver.disconnect()
    resizeObserver = null
  }
})

watch(
  () => props.effect,
  () => {
    resizeCanvas()
    startAnimation()
  }
)
</script>

<template>
  <canvas
    v-show="effect !== 'clear'"
    ref="canvasRef"
    class="weather-canvas"
  />
</template>

<style scoped>
.weather-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 5;
}
</style>
