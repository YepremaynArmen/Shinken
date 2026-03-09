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


<div class="fixed top-2 right-4 z-50">
  <img 
    src="/Kyudo2.png" 
    alt="Kyudo" 
    class="w-12 h-12 md:w-16 md:h-16 object-contain drop-shadow-lg"
    loading="lazy"
  />
</div>         



    <!-- ИСТОРИЯ КЮДО -->
      <div class="max-w-4xl mx-auto mt-32 space-y-8">
        <div class="text-center">
          <h2 class="hero-title mb-8" style="color: #10b981; font-size: clamp(2.5rem, 8vw, 5rem);">弓道の歴史</h2>
          <h3 style="font-size: clamp(1.5rem, 4vw, 3rem); font-weight: 400; color: rgba(255,255,255,0.8);">
            Путь лука через тысячелетия
          </h3>
        </div>


        <div class="prose prose-lg max-w-none text-gray-200 leading-relaxed space-y-6 text-xl">
          <p>
            <strong>Кюдо</strong> родилось ещё доисторических времён как искусство охоты. В <strong>III веке</strong> (период Ямато) лук стал одним из главных оружий самураев — появился термин <em>"кюба-но-мичи"</em> ("Путь лука и коня").
          </p>

          <p>
            В <strong>X веке</strong> (эпоха Хэйан) основана первая школа <strong>кю-дзюцу</strong> мастером Минамото-но Масацугу. Стрельба с коня стала искусством войны. В XVII веке мастер <strong>Морикава Кодзан</strong> преобразовал технику в <strong>кюдо</strong> — духовный путь.
          </p>

          <p>
            <strong>1871 год</strong> — реставрация Мэйдзи и запрет боевых искусств. Кюдо возродилось в <strong>1895 году</strong> под эгидой Ассоциации боевых добродетелей. В <strong>1953 году</strong> создана Всеяпонская Федерация Кюдо.
          </p>

          <div class="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border-2 border-emerald-400/40 p-10 rounded-3xl mt-12 backdrop-blur-sm">
            <h4 class="text-3xl font-bold text-emerald-400 mb-6 text-center">真髄</h4>
            <p class="text-2xl text-center text-emerald-100 leading-relaxed opacity-90">
              В кюдо нет победителей и побеждённых. <strong>Цель — идеальный выстрел</strong>, где сливаются воедино лук, стрела, стрелок и мишень.
            </p>
          </div>
        </div>



    </div>
           <div class="text-center mb-12" style="font-weight: 300;">
          <NuxtLink to="/kendo" style="font-size: clamp(2rem, 6vw, 4rem);" class="hover:text-yellow-400 transition-all px-6 py-3 block">Кендо / 剣道</NuxtLink>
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
