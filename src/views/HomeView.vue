<template>
  <TheHeader />
  <HeroSection />
  <ProductsSection 
    @details-click="openDetails"
    @close-details="closeDetails"
    @contacts-click="$router.push('/contact')"
  />
  <AdvantagesSection />
  <TheFooter />

  <!-- Модальное окно деталей продукта -->
  <DetailsWindow
    v-if="selectedProduct"
    :product="selectedProduct"
    @close="closeDetails"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ProductsSection from '../components/home/ProductsSection.vue'
import HeroSection from '../components/home/HeroSection.vue'
import AdvantagesSection from '../components/home/AdvantagesSection.vue'
import TheFooter from '../components/TheFooter.vue'
import TheHeader from '../components/TheHeader.vue'
import DetailsWindow from '../components/home/DetailsWindow.vue'

// Тип продукта для модального окна
interface ProductDetails {
  title: string
  description?: string
  specsImage: string
  specs: Array<{ key: string; value: string }>
}

// Состояние модального окна
const selectedProduct = ref<ProductDetails | null>(null)

function openDetails(product: ProductDetails) {
  selectedProduct.value = product
}

function closeDetails() {
  selectedProduct.value = null
}
</script>