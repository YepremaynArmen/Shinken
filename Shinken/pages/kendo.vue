<template>
  <section class="hero-section">
    <div class="max-w-6xl mx-auto px-4">
      
<div class="text-center mb-12 relative z-50" style="position: absolute; top: 2rem; left: 50%; transform: translateX(-50%);">
  <NuxtLink 
    to="/" 
    class="hover:text-yellow-400 transition-all inline-flex items-center gap-3 cursor-pointer !pointer-events-auto px-8 py-4 block"
    style="font-size: clamp(1.5rem, 3vw, 2rem); font-weight: 300; line-height: 1.2;"
  >
    <svg width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5">
      <path d="M2 10l1.5-1.5L6 6l4-4 4 4 2.5 2.5m-12 0v8a1 1 0 001 1h2m8-11l1.5 1.5M6 19v-2a1 1 0 011-1h4a1 1 0 011 1v2"/>
    </svg>
    На главную / トップページ
  </NuxtLink>
</div>


    <div class="fixed top-8 right-8 z-50">
      <img 
        src="/Kendo1.png" 
        alt="Kendo" 
        class="w-24 h-24 md:w-32 md:h-32 object-contain drop-shadow-2xl"
        loading="lazy"
      />
    </div>

<!-- ИСТОРИЯ КЭНДО -->
<div class="max-w-4xl mx-auto px-4 mt-24 space-y-8">
  
  <!-- ЗАГОЛОВОК -->
  <div class="text-center">
    <h2 class="hero-title mb-8">剣の道</h2>
    <h3 style="font-size: clamp(2rem, 6vw, 4rem); font-weight: 400; letter-spacing: 0.2em; color: rgba(255,255,255,0.8);">
      Путь меча
    </h3>
  </div>

  <!-- ОСНОВНОЙ ТЕКСТ -->
  <div class="prose prose-lg max-w-none text-gray-200 leading-relaxed space-y-6">
    
    <p>
      <strong>Кэндо</strong> родилось в <strong>XIII веке</strong> в период Камакура, когда самураи оттачивали мастерство владения мечом в школах <em>кэндзюцу</em>. Это было боевое искусство для реальных сражений, где цена ошибки — жизнь.
    </p>
    
    <p>
      Переломный момент наступил в <strong>XVIII веке</strong>, когда мастер <strong>Наканisi Тюдзо Котакэ</strong> изобрёл <strong>фукуро-синай</strong> — бамбуковый меч с кожаной обмоткой, и <strong>кэндо-гу</strong> — защитное снаряжение. Впервые воины могли спарринговать без риска для жизни.
    </p>
    
    <p>
      <strong>1876 год</strong> — эпоха Мэйдзи принесла запрет ношения мечей (<em>хайтoрэй</em>). Кэндо оказалось под угрозой исчезновения, но в <strong>1912 году</strong> Общество боевых добродетелей официально провозгласило <strong>"кэндо"</strong> — Путь меча.
    </p>
    
    <p>
      После Второй мировой войны в <strong>1952 году</strong> была создана Международная федерация кэндо (<strong>FIK</strong>). Сегодня кэндо практикуют в <strong>50+ странах</strong>, сохраняя дух самураев в современном мире.
    </p>
    
    <div class="bg-gradient-to-r from-yellow-500/10 to-red-500/10 border border-yellow-400/30 p-8 rounded-2xl mt-12">
      <h4 class="text-2xl font-bold text-yellow-400 mb-4 text-center">現代の意義</h4>
      <p class="text-xl text-center text-gray-200 leading-relaxed">
        Кэндо — это не только спорт. Это <strong>дисциплина духа</strong>, формирование характера и путь к внутреннему совершенству через мастерство меча.
      </p>
    </div>
    
  </div>
</div>

        <div class="text-center mb-12" style="font-weight: 300;">
          <NuxtLink to="/kyudo" style="font-size: clamp(2rem, 6vw, 4rem);" class="hover:text-yellow-400 transition-all px-6 py-3 block">Кюдо / 弓道</NuxtLink>
          <span class="text-gray-500 mx-8" style="font-size: 2rem;">•</span>
          <NuxtLink to="/iaido" style="font-size: clamp(2rem, 6vw, 4rem);" class="hover:text-yellow-400 transition-all px-6 py-3 block">Иайдо / 居合道</NuxtLink>
          <span class="text-gray-500 mx-8" style="font-size: 2rem;">•</span>
          <NuxtLink to="/jodo" style="font-size: clamp(2rem, 6vw, 4rem);" class="hover:text-yellow-400 transition-all px-6 py-3 block">Дзёдо / 杖道</NuxtLink>
          <span class="text-gray-500 mx-8" style="font-size: 2rem;">•</span>
          <NuxtLink to="/contacts" style="font-size: clamp(2rem, 6vw, 4rem);" class="hover:text-yellow-400 transition-all px-6 py-3 block">Екатеринбург</NuxtLink>
        </div>
      
    </div>
  </section>
</template>
