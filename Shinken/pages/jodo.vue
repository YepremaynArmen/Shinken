<template>
  <div style="min-height: 100vh; display: flex;">
    <Sidebar />
    
    <main style="
      margin-left: 320px; 
      flex: 1; 
      min-height: 100vh; 
      padding: 48px;
      background-image: url('/stars2.png');
      background-size: cover;
      background-position: center;
      background-attachment: fixed;
      position: relative;
    ">

    <!-- ИСТОРИЯ ДЗЁДО -->
      <div class="max-w-4xl mx-auto mt-32 space-y-8">
        <div class="text-center">
          <h2 class="hero-title mb-8" style="color: #10b981; font-size: clamp(2.5rem, 8vw, 5rem);">杖道</h2>
          <h3 class="hero-title "
            style="
            font-size: clamp(2rem, 6vw, 4rem); 
            font-weight: 300; 
            color: rgba(255,255,255,0.9); 
            letter-spacing: 0.1em;
          ">Путь посоха</h3>
        </div>

        <div class="prose prose-lg max-w-none text-gray-200 leading-relaxed space-y-6 text-xl">
          
          <p>Дзёдо родилось в начале <strong>XVII века</strong>. Легендарный самурай <strong>Мусо Ганносукэ</strong> создал искусство владения коротким посохом <em>дзё</em> после поединка с самим <strong>Миямото Мусаси</strong>.</p>
          
          <p>Основная школа <em>Синто Мусо Рю Дзёдо</em> разработана в период <strong>1602-1614 гг.</strong>. Мусо Ганносукэ усовершенствовал технику после 37 дней медитации в храме, создав 5 секретных принципов.</p>
          
          <p>До <strong>XX века</strong> дзёдо оставалось тайным искусством клана Курода. В <strong>1940 году</strong> получило название «дзёдо». После WWII в <strong>1955 году</strong> открылось для всех.</p>
          
          <p>Сегодня практикуется в <strong>30+ странах</strong>. Дзёдо учит контролировать дистанцию, дыхание и сохранять спокойствие против меча.</p>
          
          <div class="highlight-box">
            <p style="font-size: 1.2rem; color: rgba(255,255,255,0.95);">Дзёдо — искусство превращать обычную палку в оружие самозащиты, сохраняя дух самурая.</p>
          </div>

        </div>
      </div>      
    </main>
  </div>
</template>
