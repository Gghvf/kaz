<template>
  <div
    class="product-card"
  >
    <div class="product-label-wrapper">
      <span class="product-label">{{ product.id }}</span>
    </div>

    <!-- Блок с изображением и кнопкой -->
    <div class="product-details">
      <img
        :src="product.image"
        :alt="product.id"
        class="product-image"
        loading="lazy"
      />
      <UiButton class="UiButton" @click="handleDetailsClick">Подробнее</UiButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { type PropType } from 'vue'
import UiButton from '../common/UiButton.vue'

interface ProductDetails {
  id: string
  image: string
  specsImage?: string
  title?: string
  description?: string
  specs?: Array<{ key: string; value: string }>
}

const props = defineProps({
  product: {
    type: Object as PropType<ProductDetails>,
    required: true
  }
})

const emit = defineEmits(['details-click'])

function handleDetailsClick() {
  emit('details-click', props.product)
}
</script>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 80px;
  padding: 0 32px;
  border: 2px solid var(--color-primary);
  background-color: transparent;
  color: var(--color-primary);
  font-size: 18px;
  font-weight: 600;
  text-transform: uppercase;
  transition: all 0.4s ease;
  border-radius: 4px;
  overflow: hidden;
  position: relative;
  align-self: start;
  box-sizing: border-box;
}

.product-label-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
}

.product-label {
  font-size: 32px;
  cursor: default;
}

.product-details {
  opacity: 0;
  max-height: 0;
  overflow: hidden;
  width: 100%;
  transition: all 0.5s;
  padding: 0;
}

.product-card:hover .product-details {
  opacity: 1;
  max-height: 600px;
  padding: 4px;
  cursor: default;
}

.product-image {
  width: 100%;
  height: auto;
  border-radius: 4px;
}
</style>