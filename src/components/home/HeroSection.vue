<template>
    <div class="hero-main">
      <!-- Левая часть с текстом -->
      <aside class="hero-text-section">
        <div class="hero-text-box">
          <h1 class="hero-title">Колокшанский агрегатный завод</h1>
          <div class="hero-subtitle">С 2004 года производим асфальтосмесительные установки</div>
        </div>
      </aside>
      <!-- Правая часть с изображением -->
      <main>
        <img 
          src="/src/assets/ka160bg.jpg" 
          alt="Асфальтосмесительная установка"
          class="hero-image"
        />
      </main>
    </div>
</template>

<script setup lang="ts">
defineOptions({
  name: 'Hero'
})
</script>

<style scoped>
.hero-main {
  max-width: 1920px;
  height: 100%;
  background-color: var(--color-primary);
  display: flex;
}

.hero-text-section {
  width: 45%;
  height: 100%;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero-text-box {
  position: absolute;
  width: 40%;
  background-color: var(--color-primary);
  border-radius: 16px;
  margin-left: 35%;
  margin-top: 8%;
}

.hero-title {
  font-size: 44px;
  font-weight: 700;
  padding-top: 24px;
  color: var(--color-background);
}

.hero-subtitle {
  font-size: 36px;
  padding: 24px;
  color: var(--color-background);
}

.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}
</style>