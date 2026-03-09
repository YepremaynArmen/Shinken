export default defineNuxtConfig({
  devtools: { enabled: false },  // ✅ убирает всё: горы, "Hi there", все вкладки
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: '神剣剣道 | Shinken Kendo Екатеринбург',
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
    }
  }
})
