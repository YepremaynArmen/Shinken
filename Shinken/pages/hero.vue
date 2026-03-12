<template>
  <div style="min-height: 100vh; display: flex;">
    <Sidebar />
    
    <main style="
      margin-left: 256px; 
      flex: 1; 
      min-height: 100vh; 
      padding: 48px;
      background-image: url('/stars2.png');
      background-size: cover;
      background-position: center;
      background-attachment: fixed;
    ">
      
      <div style="
        position: absolute;
        top: 20%;
        left: 20%;
        width: 1330px;
        height: 600px;
        border-radius: 20px;
        overflow: hidden;
        z-index: 10;
      ">
        
        <!-- Текущая картинка (исчезает) -->
        <img 
          :src="images[currentIndex]"
          class="slide-image current-slide"
          width="1330"
          height="600"
          :style="{ opacity: 1 - fadeProgress }"
          alt="Текущая"
        />
        
        <!-- Следующая картинка (появляется) -->
        <img 
          :src="images[nextIndex]"
          class="slide-image next-slide"
          width="1330"
          height="600"
          :style="{ opacity: fadeProgress }"
          alt="Следующая"
        />
        
      </div>
      
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import Sidebar from '~/components/Sidebar.vue'

const images = [
  '/Kendo1.jpg',
  '/Kendo2.jpg',
  '/Kendo3.jpg',
  '/Kendo4.jpg',
  '/Kendo5.jpg',
  '/Kendo6.jpg',
  '/Kyudo1.jpg',
  '/Iaido1.jpg',
  '/Jodo1.jpg',
  '/Jodo1.jpg',
  '/Pavel1.jpg',
  '/Sensei2.jpg',
  '/Sensei1.jpg'
  
]

const currentIndex = ref(0)
const fadeProgress = ref(0)

const nextIndex = computed(() => (currentIndex.value + 1) % images.length)

let animationFrame = null

const animateFade = () => {
  fadeProgress.value += 0.0025 // ~4 секунды на смену
  if (fadeProgress.value >= 1) {
    currentIndex.value = (currentIndex.value + 1) % images.length
    fadeProgress.value = 0
  }
  animationFrame = requestAnimationFrame(animateFade)
}

onMounted(() => {
  // Preload всех картинок
  images.forEach(src => {
    const img = new Image()
    img.src = src
  })
  
  // Старт анимации через 500мс
  setTimeout(() => {
    animationFrame = requestAnimationFrame(animateFade)
  }, 500)
})

onUnmounted(() => {
  if (animationFrame) cancelAnimationFrame(animationFrame)
})
</script>

<style scoped>
.slide-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100% !important;
  height: 100% !important;
  object-fit: cover;
  /* УБИРАЕМ transition - он вызывает дёрганье */
}

.current-slide { z-index: 2; }
.next-slide { z-index: 1; }
</style>