<template>
  <button class="product-btn">
    <slot>
    </slot>
  </button>
</template>

<script setup lang="ts">
</script>

<style scoped>
.product-btn{
  font-size: 16px;
  display: block;
  margin: 0 auto;
  padding: 12px 32px;
  background: var(--color-primary);
  color: var(--color-black);
  border: 2px solid var(--color-primary);
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
}

.product-btn:hover {
  background: var(--color-background);
  border: 2px solid var(--color-primary);
  color: var(--color-primary);
}
</style>