<template>
  <div class="details-window-overlay" @click.self="close">
    <div class="details-window">
      <!-- Шапка окна с заголовком и кнопкой закрытия -->
      <div class="details-header">
        <button class="close-button" @click.stop="close">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>

      <div class="details-content">
        <!-- Левая часть: схема продукта -->
        <div class="details-left">
          <img
            v-if="product.specsImage"
            :src="product.specsImage"
            alt="Схема установки"
            class="scheme-image"
          />
          <h3 class="scheme-label" v-if="product.title">{{ product.title }}</h3>
        </div>

        <!-- Правая часть: характеристики -->
        <div class="details-right">
          <h2 class="window-title" v-if="product.title">
            Технические характеристики установки "{{ product.title }}"
          </h2>
          
          <div class="specs-list" v-if="product.specs">
            <template v-for="(spec, index) in product.specs" :key="index">
              <div class="spec-row">
                <span class="spec-key">{{ spec.key }}</span>
                <span class="spec-value">{{ spec.value }}</span>
              </div>
              <div class="row-divider" :style="{ opacity: index < product.specs.length - 1 ? 0.3 : 0 }"></div>
            </template>
          </div>

          <!-- Кнопка перехода к контактам -->
          <UiButton 
            @click="$router.push('/contacts')"
          >К контактам</UiButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch, onMounted, onBeforeUnmount } from 'vue'
import type { PropType } from 'vue'
import UiButton from '../common/UiButton.vue'

interface ProductDetails {
  title: string
  description?: string
  specsImage: string
  specs: Array<{ key: string; value: string }>
}

const props = defineProps({
  product: {
    type: Object as PropType<ProductDetails>,
    required: true
  }
})

const emit = defineEmits(['close'])

// Сохраняем оригинальное значение overflow
let originalOverflow: string | null = null;

const disableBodyScroll = () => {
  originalOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
};

const enableBodyScroll = () => {
  document.body.style.overflow = originalOverflow ?? '';
};

// Отслеживаем открытие/закрытие окна через наличие данных в props.product
watch(
  () => props.product,
  (newProduct, oldProduct) => {
    if (newProduct && !oldProduct) {
      // Открытие окна
      disableBodyScroll();
    } else if (!newProduct && oldProduct) {
      // Закрытие окна
      enableBodyScroll();
    }
  },
  { immediate: true } // сразу смотрим начальное состояние
)

function close() {
  emit('close')
}

// Обработчик клика вне окна (остался без изменений)
onMounted(() => {
  const onClickOutside = (e: MouseEvent) => {
    if (!props.product) return
    // Если клик вне окна — закрываем
    if (!(e.target as HTMLElement).closest('.details-window')) {
      close()
    }
  }

  document.addEventListener('click', onClickOutside, true)
  
  // Удаляем слушатель при размонтировании компонента
  onBeforeUnmount(() => {
    document.removeEventListener('click', onClickOutside as any, true)
    // Также гарантируем восстановления скролла при размонтировании
    enableBodyScroll();
  })
})
</script>

<style scoped>
.details-window-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  height: 100vh;
  background-color: var(--color-mute);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  z-index: 1000;
}

.details-window {
  max-width: 1500px;
  width: 90%;
  height: 70vh;
  min-height: 400px;
  background-color: var(--color-background);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

@media (max-width: 768px) {
  .details-window {
    width: 95%;
    height: 60vh;
  }
}

.details-header {
  display: flex;
  padding: 12px 16px;
  background-color: var(--color-background);
  border-bottom: 1px solid var(--color-primary);
}

.details-content {
  display: flex;
  width: 100%;
  height: 100%;
  flex: 1;
  overflow: hidden;
}

/* Левая часть: схема */
.details-left {
  flex: 0 0 40%;
  padding: 24px;
  border-right: 2px solid var(--color-primary);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.scheme-image {
  max-height: 70%;
  object-fit: contain;
  border-radius: 8px;
}

.scheme-label {
  margin-top: 16px;
  color: var(--color-text-muted);
  font-size: 14px;
  text-align: center;
}

/* Правая часть: характеристики */
.details-right {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
  min-width: 0;
}

.window-title {
  font-size: 28px;
  font-weight: 700;
  color: var(--color-primary);
  margin: 0 0 24px;
  border-bottom: 2px solid var(--color-primary);
  padding-bottom: 16px;
}

.specs-list {
  display: flex;
  flex-direction: column;
}

.spec-row {
  display: flex;
  margin-bottom: 14px;
}

.spec-key {
  width: 35%;
  font-size: 16px;
  color: var(--color-white);
  line-height: 1.4;
}

.spec-value {
  flex: 1;
  font-size: 16px;
  color: var(--color-primary);
  line-height: 2;
  padding-left: 20px;
  border-left: 2px solid var(--color-primary);
}

.close-button {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: transparent;
  border: 2px solid var(--color-primary);
  color: var(--color-primary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  margin-left: auto;
}

.close-button:hover {
  background-color: var(--color-primary);
  color: var(--color-white);
}
</style>