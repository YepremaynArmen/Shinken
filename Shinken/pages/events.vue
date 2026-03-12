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
      <div class="max-w-4xl mx-auto mt-32 text-center">
        <h2 class="hero-title mb-8" style="color: #10b981; font-size: clamp(2.5rem, 8vw, 5rem);">行事</h2>
        <h3 class="hero-title" style="
          font-size: clamp(2rem, 6vw, 4rem); 
          font-weight: 300; 
          color: rgba(255,255,255,0.9); 
          letter-spacing: 0.1em;
        ">События и турниры</h3>
      </div>
    </main>
  </div>
</template>
