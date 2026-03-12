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

    <!-- ИСТОРИЯ ИАЙДО -->
      <div class="max-w-4xl mx-auto mt-32 space-y-8">
        <div class="text-center">
          <h2 class="hero-title mb-8" style="color: #10b981; font-size: clamp(2.5rem, 8vw, 5rem);">居合道</h2>
          <h3 class="hero-title "
            style="
            font-size: clamp(2rem, 6vw, 4rem); 
            font-weight: 300; 
            color: rgba(255,255,255,0.9); 
            letter-spacing: 0.1em;
          ">Путь извлечения меча</h3>
        </div>

        <div class="prose prose-lg max-w-none text-gray-200 leading-relaxed space-y-6 text-xl">
          
          <p>Иайдо возникло в <strong>XVII веке</strong> в эпоху Эдо. Хаяси Сэндзаэмон, основатель школы <em>Мусо Хёден Эйсин Рю</em>, систематизировал техники мгновенного извлечения меча из ножен для самозащиты.</p>
          
          <p>В <strong>XIX веке</strong> мастер <strong>Накамура Тадао</strong> основал школу <em>Мусо Синкагэ Рю</em>, которая стала основой современного иайдо. Техники отрабатывались против воображаемого противника.</p>
          
          <p><strong>1932 год</strong> — создание Всеяпонской федерации иайдо. В <strong>1977 году</strong> образована Международная федерация иайдо (<strong>IIF</strong>). Иайдо признано официальным видом спорта.</p>
          
          <p>Сегодня иайдо практикуют в <strong>40+ странах</strong>. Каждое движение — это искусство, где важны не только техника, но и <strong>дыхание, осанка, взгляд</strong>.</p>
          
          <div class="highlight-box">
            <p style="font-size: 1.2rem; color: rgba(255,255,255,0.95);">Иайдо учит молниеносной реакции, абсолютной концентрации и красоте движения — меч становится продолжением духа.</p>
          </div>

        </div>
      </div>      
    </main>
  </div>
</template>
