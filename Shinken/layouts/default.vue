<template>
  <div class="min-h-screen flex font-serif">
    
    <!-- 🔵 СИНЯЯ ПАНЕЛЬ (z-index повыше) -->
    <aside class="w-64 bg-blue-900 text-white p-8 fixed h-full z-50 shadow-xl">
      <div class="mb-12">
        <!-- <h1 class="text-3xl font-black tracking-widest mb-6">神剣剣</h1> -->
      </div>
    </aside>

    <!-- ✅ КОНТЕНТ С ПРАВИЛЬНЫМ ОТСТУПОМ -->
    <main class="ml-64 flex-1 bg-white min-h-screen py-12 px-8">
      <NuxtPage />
    </main>
  </div>
</template>
