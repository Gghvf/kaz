<template>
  <footer class="footer">
    <span>2004 — {{ currentYear }} Колокшанский Агрегатный Завод</span>
  </footer>
</template>

<script setup lang="ts">
    const currentYear = new Date().getFullYear();;
</script>

<style scoped>
  .footer {
  padding: 24px;
  background-color: var(--color-background);
  border-top: 1px solid var(--color-primary);
  text-align: center;
  color: var(--color-white);
  margin-top: 32px;
  }
</style>