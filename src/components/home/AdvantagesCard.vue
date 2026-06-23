<template>
  <article class="advantage-card">
    <div class="icon-wrapper" :class="{ active: isHovered }">
      <img 
        v-bind:src="iconPath" 
        v-bind:alt="title" 
        class="icon"
      />
    </div>
    <h3 class="advantage-title">{{ title }}</h3>
    <p class="advantage-desc">{{ description }}</p>
  </article>
</template>

<script setup lang="ts">
import { ref} from 'vue'

// Props для карточки
interface IAdvantagesCardProps {
  title: string
  description: string
  iconPath: string
  activeClass?: string
}

const props = withDefaults(defineProps<IAdvantagesCardProps>(), {
  activeClass: 'active'
})

const isHovered = ref(false)
</script>

<style scoped>
/* Карточка */
.advantage-card {
  position: relative;
  padding: 40px 36px;
  border-radius: 16px;
  background-color: var(--color-card-background);
  border: 1px solid var(--color-card-background);
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  cursor: default;
  min-height: 320px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.advantage-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 16px;
  padding: 2px;
  background: linear-gradient(45deg, 
    transparent, 
    var(--color-primary), 
    transparent);
  -webkit-mask: 
    linear-gradient(var(--color-white)) content-box, 
    linear-gradient(var(--color-white));
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.4s ease;
}

.advantage-card:hover {
  background-color: var(--color-card-hover);
  border-color: var(--color-primary);
  transform: translateY(-8px);
}

.advantage-card:hover::before {
  opacity: 1;
}

/* Оболочка иконки */
.icon-wrapper {
  margin-bottom: 32px;
}

.icon-wrapper.active {
  transform: scale(1.08) rotate(-3deg);
}

.icon {
  width: 160px;
  height: 160px;
}

/* Заголовок карточки */
.advantage-title {
  font-size: 24px;
  font-weight: 600;
  color: var(--color-primary);
  margin: 0 0 16px;
  letter-spacing: -0.5px;
}

/* Описание карточки */
.advantage-desc {
  font-size: 16px;
  color: var(--color-white);
  max-width: 280px;
}
</style>