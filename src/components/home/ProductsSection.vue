<template>
  <section class="products">
    <div class="products-container">
      <h2 class="products-title">Продукция</h2>

      <div class="products-grid">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
          @details-click="$emit('details-click', $event)"
          @close-details="$emit('close-details')"
          @contacts-click="$emit('contacts-click')"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ProductCard from './ProductCard.vue'

// Тип продукта для модального окна — должен содержать id и image (required) + все дополнительные поля
interface ProductDetails {
  id: string
  image: string
  specsImage?: string
  title?: string
  description?: string
  specs?: Array<{ key: string; value: string }>
}

const products = ref<ProductDetails[]>([
  { 
    id: 'КА-240', 
    image: '/src/assets/ka240card.jpg',
    specsImage: '/src/assets/ka240scheme.png',
    title: 'КА-240',
    description: 'Перемещающаяся, быстромонтируемая установка циклического действия',
    specs: [
      { key: 'Тип установки:', value: 'Перемещаемая, быстромонтируемая, циклического действия' },
      { key: 'Производительность при 4% влажности минералов:', value: '240 т/час' },
      { key: 'Установленная мощность:', value: '350 кВт' },
      { key: 'Бункеры-дозаторы:', value: '6 х 20 м³' },
      { key: 'Сушильный барабан:', value: '4 х 15 кВт, 20 МВт' },
      { key: 'Виброгрохот, количество фракций:', value: '6' },
      { key: 'Бункер горячих минералов:', value: '6 фракций, 56 т' },
      { key: 'Устройство очистки отходящих газов:', value: 'Рукавные фильтры' },
      { key: 'Устройства взвешивания:', value: 'Тензодатчики' },
      { key: 'Тип смесителя:', value: 'Циклический' },
      { key: 'Максимальная масса замеса:', value: '3 000 кг' },
      { key: 'Цикл одного замеса:', value: '45 сек' },
      { key: 'Привод исполнительных механизмов:', value: 'Электропневматический' },
      { key: 'Система управления:', value: 'Автоматическая с МСУ' },
      { key: 'Длина установки:', value: '59 700 мм' },
      { key: 'Ширина установки:', value: '26 860 мм' },
      { key: 'Высота установки:', value: '25 465 мм' }
    ]
  },
  { 
    id: 'КА-160', 
    image: '/src/assets/ka160card.jpg',
    specsImage: '/src/assets/ka160scheme.png',
    title: 'КА-160',
    description: 'Перемещающаяся, быстромонтируемая установка циклического действия',
    specs: [
      { key: 'Тип установки:', value: 'Перемещаемая, быстромонтируемая, циклического действия' },
      { key: 'Производительность при 3% влажности минералов:', value: '160 т/час' },
      { key: 'Установленная мощность:', value: '350 кВт' },
      { key: 'Бункеры-дозаторы:', value: '6 х 12,5 м³' },
      { key: 'Сушильный барабан:', value: '4 х 11 кВт, 14 МВт' },
      { key: 'Виброгрохот, количество фракций:', value: '6' },
      { key: 'Бункер горячих минералов:', value: '6 фракций, 25 т' },
      { key: 'Устройство очистки отходящих газов:', value: 'Рукавные фильтры' },
      { key: 'Устройства взвешивания:', value: 'Тензодатчики' },
      { key: 'Тип смесителя:', value: 'Циклический' },
      { key: 'Максимальная масса замеса:', value: '2 000 кг' },
      { key: 'Цикл одного замеса:', value: '45 сек' },
      { key: 'Привод исполнительных механизмов:', value: 'Электропневматический' },
      { key: 'Система управления:', value: 'Автоматическая с МСУ' },
      { key: 'Длина установки:', value: '54 250 мм' },
      { key: 'Ширина установки:', value: '24 650 мм' },
      { key: 'Высота установки:', value: '22 735 мм' }
    ]
  },
  { 
    id: 'КА-120', 
    image: '/src/assets/ka120card.jpg',
    specsImage: '/src/assets/ka120scheme.png',
    title: 'КА-120',
    description: 'Перемещающаяся, быстромонтируемая установка циклического действия',
    specs: [
      { key: 'Тип установки:', value: 'Перемещаемая, быстромонтируемая, циклического действия' },
      { key: 'Производительность при 4% влажности минералов:', value: '120 т/час' },
      { key: 'Установленная мощность:', value: '300 кВт' },
      { key: 'Бункеры-дозаторы:', value: '5 х 12,5 м³' },
      { key: 'Сушильный барабан:', value: '2 х 15 кВт, 13,9 МВт' },
      { key: 'Виброгрохот, количество фракций:', value: '5' },
      { key: 'Бункер горячих минералов:', value: '5 фракций, 25 т' },
      { key: 'Устройство очистки отходящих газов:', value: 'Рукавные фильтры' },
      { key: 'Устройства взвешивания:', value: 'Тензодатчики' },
      { key: 'Тип смесителя:', value: 'Циклический' },
      { key: 'Максимальная масса замеса:', value: '2 000 кг' },
      { key: 'Цикл одного замеса:', value: '45 сек' },
      { key: 'Привод исполнительных механизмов:', value: 'Электропневматический' },
      { key: 'Система управления:', value: 'Автоматическая с МСУ' },
      { key: 'Длина установки:', value: '48 350 мм' },
      { key: 'Ширина установки:', value: '26 200 мм' },
      { key: 'Высота установки:', value: '19 700 мм' }
    ]
  },
  { 
    id: 'УГС-240', 
    image: '/src/assets/ugs240card.jpg',
    specsImage: '/src/assets/ugs240scheme.png',
    title: 'УГС-240',
    description: 'Перемещающаяся, быстромонтируемая установка циклического действия',
    specs: [
      { key: 'Тип установки:', value: 'Перемещаемая, быстромонтируемая, циклического действия' },
      { key: 'Производительность:', value: '180 м³/час' },
      { key: 'Установленная мощность:', value: '150 кВт' },
      { key: 'Рабочее напряжение:', value: '380 В' },
      { key: 'Бункеры-дозаторы:', value: '4 х 20,0 м³' },
      { key: 'Емкость мин. порошка:', value: '40,0 м³' },
      { key: 'Емкость эмульсии:', value: '50,0 м³' },
      { key: 'Емкость воды:', value: '50,0 м³' },
      { key: 'Устройства взвешивания:', value: 'Тензодатчики' },
      { key: 'Тип смесителя:', value: 'циклического действия' },
      { key: 'Привод исполнительных механизмов:', value: 'Электропневматический' },
      { key: 'Система управления:', value: 'Автоматическая с МСУ' },
      { key: 'Длина установки:', value: '47 200 мм' },
      { key: 'Ширина установки:', value: '21 550 мм' },
      { key: 'Высота установки:', value: '16 615 мм' }
    ]
  },
])
</script>

<style scoped>
.products {
  padding: 80px 48px;
  background-color: var(--color-background);
}

.products-container {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

.products-title {
  font-size: 42px;
  font-weight: 700;
  color: var(--color-primary);
  margin: 0 0 48px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
}
</style>