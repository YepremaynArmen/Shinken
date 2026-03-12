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

    <!-- ИСТОРИЯ  -->
      <div class="max-w-4xl mx-auto mt-32 space-y-8">
        <div class="text-center">
          <h2 class="hero-title mb-8" style="color: #10b981; font-size: clamp(2.5rem, 8vw, 5rem);">剣の道</h2>
          <h3 class="hero-title "
            style="
            font-size: clamp(2rem, 6vw, 4rem); 
            font-weight: 300; 
            color: rgba(255,255,255,0.9); 
            letter-spacing: 0.1em;
          ">Путь меча</h3>
        </div>


        <div class="prose prose-lg max-w-none text-gray-200 leading-relaxed space-y-6 text-xl">
          
          <p>Кэндо родилось в <strong>XIII веке</strong> в период Камакура, когда самураи оттачивали мастерство владения мечом в школах <em>кэндзюцу</em>.</p>
          
          <p>Переломный момент наступил в <strong>XVIII веке</strong>, когда мастер <strong>Наканisi Тюдзо Котакэ</strong> изобрёл <strong>фукуро-синай</strong> и <strong>кэндо-гу</strong>.</p>
          
          <p><strong>1876 год</strong> — запрет ношения мечей. В <strong>1912 году</strong> кэндо официально стало "Путём меча".</p>
          
          <p>После WWII в <strong>1952 году</strong> создана <strong>FIK</strong>. Сегодня кэндо в <strong>50+ странах</strong>.</p>
          
          <div class="highlight-box">
            <p style="font-size: 1.2rem; color: rgba(255,255,255,0.95);">Кэндо — дисциплина духа и путь к внутреннему совершенству.</p>
          </div>


        </div>
        </div>      
    </main>
  </div>
</template>
