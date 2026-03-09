<template>
  <section class="hero-section">
    <div class="max-w-6xl mx-auto px-4">
      <img 
        src="/logo3.png"
        alt="Синкен Клуб"
        class="mx-auto mb-8 block w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48"
      />
      <h1 class="hero-title">神剣</h1>
      
      <h2 style="font-size: clamp(1rem, 6vw, 1rem); font-weight: 800; letter-spacing: 0.15em; color: #fff; margin-bottom: 2rem; text-shadow: 0 4px 12px rgba(0,0,0,0.5);">
        С И Н К Е Н
      </h2>
      
        <div class="text-center mb-12" style="font-weight: 300;">
          <NuxtLink to="/kendo" style="font-size: clamp(2rem, 6vw, 4rem);" class="hover:text-yellow-400 transition-all px-6 py-3 block">Кендо / 剣道</NuxtLink>
          <span class="text-gray-500 mx-8" style="font-size: 2rem;">•</span>
          <NuxtLink to="/kyudo" style="font-size: clamp(2rem, 6vw, 4rem);" class="hover:text-yellow-400 transition-all px-6 py-3 block">Кюдо / 弓道</NuxtLink>
          <span class="text-gray-500 mx-8" style="font-size: 2rem;">•</span>
          <NuxtLink to="/iaido" style="font-size: clamp(2rem, 6vw, 4rem);" class="hover:text-yellow-400 transition-all px-6 py-3 block">Иайдо / 居合道</NuxtLink>
          <span class="text-gray-500 mx-8" style="font-size: 2rem;">•</span>
          <NuxtLink to="/jodo" style="font-size: clamp(2rem, 6vw, 4rem);" class="hover:text-yellow-400 transition-all px-6 py-3 block">Дзёдо / 杖道</NuxtLink>
          <span class="text-gray-500 mx-8" style="font-size: 2rem;">•</span>
          <NuxtLink to="/contacts" style="font-size: clamp(2rem, 6vw, 4rem);" class="hover:text-yellow-400 transition-all px-6 py-3 block">Екатеринбург</NuxtLink>
        </div>
      
      <p style="font-size: clamp(1rem, 2.5vw, 1.8rem); color: rgba(255,255,255,0.75); font-weight: 300; margin-bottom: 0.4rem;">
        Центр развития боевых искусств
      </p>
      <p style="font-size: clamp(0.9rem, 2vw, 1.4rem); color: rgba(255,255,255,0.65); font-weight: 300;">
        武術発展センター
      </p>
    </div>
  </section>
</template>
