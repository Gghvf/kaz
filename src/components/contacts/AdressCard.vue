<template>
  <div class="adress-card">
    <h3 class="adress-title">{{ title }}</h3>
    
    <p class="adress-address">{{ address }}</p>
  </div>
</template>

<script setup lang="ts">
interface AdressCardProps {
  title?: string;
  address: string;
}

const props = defineProps<AdressCardProps>();
</script>

<style scoped>
.adress-card {
  background-color: var(--color-background);
  border: 2px solid var(--color-primary);
  border-radius: 20px;
  padding: 24px;
  max-width: calc(50% - 10px);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  position: relative;
}

.adress-card:hover {
  transform: scale(1.03);
  background-color: var(--color-card-hover);
}

.adress-title {
  color: var(--color-primary);
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 16px;
  text-align: center;
  line-height: 1.4;
}

.adress-address {
  color: var(--color-white);
  font-size: 18px;
  text-align: center;
  line-height: 1.6;
}
</style>
