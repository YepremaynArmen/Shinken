<template>
  <nav style="width: 290px; background-color: #161a38; color: white; padding: 32px; position: fixed; height: 100vh; z-index: 50; box-shadow: 4px 0 12px rgba(0,0,0,0.1);">
    
        <!-- Заголовок -->
    <router-link to="/hero" class="nav-link" :class="{ active: $route.path === '/hero' }">
      <div class="logo-header">
        <!-- ЛЕВЫЙ: текст -->
        <div class="logo-text">
          <div>Синкен</div>
          <div class="kanji">神剣剣</div>
        </div>
        
        <!-- ПРАВЫЙ: логотип -->
        <div class="logo-image">
          <img src="/public/logo3.png" alt="Лого" style="max-width: 140px; height: auto; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.3);">
        </div>
      </div>
    </router-link>


    
    <ul style="list-style: none; padding: 0; margin: 0;">
      <li style="margin-bottom: 16px;">
        <router-link to="/kendo" class="nav-link" :class="{ active: $route.path === '/kendo' }">
          Кендо剣道
        </router-link>
      </li>
      <li>
        <router-link to="/kyudo" class="nav-link" :class="{ active: $route.path === '/kyudo' }">
          Кюдо 弓道
        </router-link>
      </li>
      <li>
        <router-link to="/iaido" class="nav-link" :class="{ active: $route.path === '/iaido' }">
          Иайдо 居合道
        </router-link>
      </li>
      <li>
        <router-link to="/jodo" class="nav-link" :class="{ active: $route.path === '/jodo' }">
          Дзёдо 杖道
        </router-link>
      </li>
      <hr style="border: none; height: 1px; background: #3b82f6; margin: 12px 0;">
      <li>
        <router-link to="/history" class="nav-link" :class="{ active: $route.path === '/history' }">
          История клуба <br>クラブの歴史
        </router-link>
      </li>      
      <li>
        <router-link to="/events" class="nav-link" :class="{ active: $route.path === '/events' }">
          Мероприятия<br> 行事
        </router-link>
      </li>
      <li>
        <router-link to="/contacts" class="nav-link" :class="{ active: $route.path === '/contacts' }">
          Контакты <br>連絡先
        </router-link>
      </li>
    </ul>

  </nav>
</template>

<style scoped>
.logo-link {
  display: block;
  margin-bottom: 48px;
  text-decoration: none;
  color: inherit;
}

.logo-title {
  font-size: 24px;
  font-weight: bold;
  border-bottom: 1px solid #3b82f6;
  padding-bottom: 16px;
  cursor: pointer;
  background: #2563eb;
}

.nav-link {
  display: block;
  padding: 16px;
  border-radius: 8px;
  color: white;
  text-decoration: none;
  font-weight: bold;
  font-size: 18px;
  transition: background 0.3s;
}

.nav-link:hover {
  background: #1e40af;
}

.nav-link.active {
  background: #2563eb !important;
}

.logo-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 16px;
  /* background: #2563eb; */
  border-bottom: 1px solid #3b82f6;
  cursor: pointer;
}

.logo-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-weight: bold;
}

.logo-text div {
  font-size: 24px;
  line-height: 1.1;
}

.kanji {
  font-size: 20px;
  opacity: 0.9;
}

.logo-image {
  flex-shrink: 0;
}
</style>  
