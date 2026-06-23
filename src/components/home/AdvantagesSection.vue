<template>
  <section class="advantages">
    <div class="advantages-container">
      <h2 class="advantages-title in-view">Почему стоит выбрать нас?</h2>

      <div class="advantages-grid">
        <AdvantagesCard 
          title="Надежность" 
          description="Наши заводы поставляются с 2004 года по всей России."
          iconPath="/src/assets/reliability.svg"
        />
        <AdvantagesCard 
          title="Запчасти всегда в наличии" 
          description="Заказывайте запчасти как для наших, так и для импортных АБЗ."
          iconPath="/src/assets/details.svg"
        />
        <AdvantagesCard 
          title="Сервис" 
          description="Мы не только производим, но и обслуживаем многочисленные агрегаты."
          iconPath="/src/assets/service.svg"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'

import AdvantagesCard from './AdvantagesCard.vue'

// Intersection Observer для отслеживания появления заголовка на экране
let observer: IntersectionObserver | null = null

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view')
        } else {
          entry.target.classList.remove('in-view')
        }
      })
    },
    {
      rootMargin: '0px',
      threshold: 0.3, // Заголовок должен быть виден на 30% для срабатывания
    }
  )

  const titleElement = document.querySelector('.advantages-title')
  if (titleElement) {
    observer.observe(titleElement)
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
  }
})
</script>

<style scoped>
.advantages {
  padding: 80px 48px;
  background-color: var(--color-background);
  overflow: hidden;
}

.advantages-container {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

/* Заголовок */
.advantages-title {
  font-size: 42px;
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: 64px;
  position: relative;
  display: inline-block;
}

/* Линия подчеркивания заголовка */
.advantages-title {
  will-change: transform;
}

/* Анимация появления линии при скролле к элементу */
@keyframes expandLine {
  from {
    width: 0;
    opacity: 1;
  }
  to {
    width: 100%;
    opacity: 1;
  }
}

/* Линия подчеркивания - изначально скрыта */
.advantages-title:not(.in-view)::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -12px;
  width: 100%;
  height: 3px;
  background-color: transparent;
  transform-origin: left;
}

/* Когда элемент во вью - показываем и запускаем анимацию */
.advantages-title.in-view::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -12px;
  width: 0;
  height: 3px;
  background-color: var(--color-primary);
  animation: expandLine 1.5s ease-out forwards;
}

/* Сетка карточек */
.advantages-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 32px;
}

/* Карточка - анимация появления */
.advantage-card {
  animation: slideUpFade 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) backwards;
}

.advantage-card:nth-child(1) { animation-delay: 0.1s; }
.advantage-card:nth-child(2) { animation-delay: 0.2s; }
.advantage-card:nth-child(3) { animation-delay: 0.3s; }

@keyframes slideUpFade {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Сетка карточек - отступы между элементами */
.advantages-grid > .advantage-card {
  animation: none !important;
}
</style>