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

    <!-- ИСТОРИЯ КЮДО -->
      <div class="max-w-4xl mx-auto mt-32 space-y-8">
        <div class="text-center">
          <h2 class="hero-title mb-8" style="color: #10b981; font-size: clamp(2.5rem, 8vw, 5rem);">弓道の歴史</h2>
          <h3 class="hero-title "
            style="
            font-size: clamp(2rem, 6vw, 4rem); 
            font-weight: 300; 
            color: rgba(255,255,255,0.9); 
            letter-spacing: 0.1em;
          ">Путь лука</h3>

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
              В кюдо нет победителей и побеждённых.
            </p>
          </div>
          <div class="highlight-box">
            <p style="font-size: 1.2rem; color: rgba(255,255,255,0.95);"><strong>Цель — идеальный выстрел</strong>, где сливаются воедино лук, стрела, стрелок и мишень.</p>
          </div>

        </div>
        </div>

      </main>

    </div>


  
</template>
