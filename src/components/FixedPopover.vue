<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import {
  Popover,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Button } from '@/components/ui/button'

const isOpen = ref(false)
const popoverContainer = ref(null)
const activeWeather = ref('auto')

const emit = defineEmits(['set-background', 'set-weather'])

const selectBackground = (backgroundName) => {
  emit('set-background', backgroundName)
}

const selectWeather = (effect) => {
  activeWeather.value = effect
  emit('set-weather', effect === 'auto' ? null : effect)
}

const handleClickOutside = (event) => {
  if (popoverContainer.value && !popoverContainer.value.contains(event.target)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <div ref="popoverContainer" class="fixed bottom-6 right-6 z-50">
    <!-- Video container - stays in DOM always with v-show -->
    <div v-show="isOpen" class="fixed bottom-20 right-2 left-2 md:left-auto md:right-6 z-50 bg-black rounded-lg overflow-y-auto shadow-lg border-4 border-[#908933] p-4 md:p-5 text-white max-w-[calc(100vw-16px)] md:max-w-xl max-h-[calc(100vh-120px)] flex flex-col">
      <div class="relative w-full aspect-video shrink-0">
        <iframe class="absolute top-0 left-0 w-full h-full" src="https://www.youtube.com/embed/OIdLtekZ3B0?si=fO9d5kb4d7R7A5Gt" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
      
      <div class="flex flex-col gap-4 justify-center items-center pt-5">
        <h6>Choose Lighting</h6>
        <div class="btn-container flex flex-row justify-center items-center gap-4">
          <Button size="icon" class="rounded-full cursor-pointer" @click="selectBackground('bg_morning.jpg')" title="Morning">
            <img src="/bg_morning_sm_rounded.png" class="object-cover" />
          </Button>
          <Button size="icon" class="rounded-full cursor-pointer" @click="selectBackground('bg_day.jpg')" title="Day">
            <img src="/bg_day_sm_rounded.png" class="object-cover" />
          </Button>
          <Button size="icon" class="rounded-full cursor-pointer" @click="selectBackground('bg_evening.jpg')" title="Evening">
            <img src="/bg_evening_sm_rounded.png" class="object-cover" />
          </Button>
        </div>
      </div>

      <div class="flex flex-col gap-3 justify-center items-center pt-4 border-t border-gray-700 mt-4">
        <h6>Weather Effect
          <span class="info-wrapper">
            <i class="fa-solid fa-circle-info"></i>
            <span class="tooltip bg-black rounded-lg border border-[#908933] p-4!">
              La météo peut être adaptée à votre localisation. Si vous l'autorisez, votre position est utilisée pour afficher des effets météorologiques sur ce site internet correspondant à votre région. En cas de refus, une localisation approximative basée sur l'adresse IP peut être utilisée. Aucune donnée de localisation n'est enregistrée.
            </span>
          </span>
        </h6>
        <div class="btn-container flex flex-row justify-center items-center gap-2 flex-wrap">
          <button
            v-for="opt in [
              { key: 'auto', label: '☀️ Auto' },
              { key: 'rain', label: '🌧️ Rain' },
              { key: 'snow', label: '❄️ Snow' },
              { key: 'thunderstorm', label: '⛈️ Storm' },
              { key: 'clear', label: '🚫 None' },
            ]"
            :key="opt.key"
            :title="opt.label"
            :class="[
              'px-3 py-1.5 rounded-lg text-sm transition-all duration-200 cursor-pointer',
              activeWeather === opt.key
                ? 'bg-[#908933] text-white ring-2 ring-[#b8b044] ring-offset-1 ring-offset-black'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            ]"
            @click="selectWeather(opt.key)"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>
    </div>

    <!-- Popover trigger button -->
    <Popover v-model:open="isOpen">
      <PopoverTrigger as-child>
        <button class="px-4 py-2 bg-gray-950 text-white rounded-lg hover:bg-gray-800 transition-colors">
          <i class="fa-solid fa-ellipsis"></i>
        </button>
      </PopoverTrigger>
    </Popover>
  </div>
</template>

<style scoped>
.info-wrapper {
    position: relative;
    display: inline-block;
}

.tooltip {
    position: absolute;

    bottom: calc(100% + 10px);
    left: 50%;

    transform: translateX(-50%);

    width: 250px;
    padding: 10px;

    opacity: 0;
    visibility: hidden;

    transition: .2s;
}

.info-wrapper:hover .tooltip {
    opacity: 1;
    visibility: visible;
}
</style>
