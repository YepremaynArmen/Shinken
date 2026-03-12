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

    <!-- КОНТАКТЫ И РАСПИСАНИЕ -->
      <div class="max-w-4xl mx-auto mt-32 space-y-8">
        <div class="text-center">
          <h2 class="hero-title mb-8" style="color: #10b981; font-size: clamp(2.5rem, 8vw, 5rem);">連絡先</h2>
          <h3 class="hero-title "
            style="
            font-size: clamp(2rem, 6vw, 4rem); 
            font-weight: 300; 
            color: rgba(255,255,255,0.9); 
            letter-spacing: 0.1em;
          ">Контакты</h3>
        </div>

        <div class="prose prose-lg max-w-none text-gray-200 leading-relaxed space-y-6 text-xl">
          
          <p>Тренировки проходят в <strong>Екатеринбурге</strong> по адресу: <strong>ул. Юмашева, 20</strong>.</p>
          
          <p><strong>Расписание занятий:</strong></p>
          
          <div class="highlight-box">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; text-align: center;">
              <div>
                <h4 style="color: #fbbf24; font-size: 1.5rem; margin-bottom: 1rem;">Кэндо / Иайдо</h4>
                <p style="font-size: 1.3rem;"> Среда, Пятница<br><strong>20:00-21:30</strong></p>
              </div>
              <div>
                <h4 style="color: #fbbf24; font-size: 1.5rem; margin-bottom: 1rem;">Дзёдо / Кюдо</h4>
                <p style="font-size: 1.3rem;">Вторник, Четверг<br><strong>20:00-21:30</strong></p>
              </div>
            </div>
          </div>

          <p><strong>Стоимость:</strong> 800₽ / занятие | 6000₽ / месяц</p>
          
          <div class="highlight-box">
            <h4 style="color: #fbbf24; font-size: 1.5rem; margin-bottom: 1rem; text-align: center;">📱 Связь с нами</h4>
            <div style="display: flex; flex-wrap: wrap; gap: 2rem; justify-content: center; font-size: 1.4rem;">
              <a href="https://t.me/kendo_ekb" target="_blank" style="color: #0088cc; text-decoration: none;">
                📱 Telegram
              </a>
              <a href="https://vk.com/kendo_ekb" target="_blank" style="color: #4680c2; text-decoration: none;">
                👥 ВКонтакте
              </a>
              <a href="https://youtube.com/@kendo_ekb" target="_blank" style="color: #ff0000; text-decoration: none;">
                ▶️ YouTube
              </a>
            </div>
          </div>

          <p style="text-align: center; font-style: italic; color: rgba(255,255,255,0.7);">
            Запись на пробное занятие бесплатная. Приходите!
          </p>

        </div>
      </div>      
    </main>
  </div>
</template>
