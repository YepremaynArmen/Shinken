<template>
  <div>
    <!-- ЛОГОТИП ЛЕВОГО ВЕРХНЕГО (кроме главной) -->
    <header v-if="$route.path !== '/'" class="fixed top-4 left-4 z-50">
      <NuxtLink to="/">
        <img 
          src="/logo3.png" 
          alt="Синкен Клуб" 
          class="w-12 h-12 md:w-14 md:h-14 hover:scale-110 transition-all duration-300 drop-shadow-xl"
        />
      </NuxtLink>
    </header>
    
    <main class="pt-0">
      <slot />
    </main>
  </div>
</template>
