<template>
  <header class="hero" role="banner">
    <nav class="hero-navigation">
      <RouterLink to="/" class="nav-link" active-class="active">Главная</RouterLink>
      <RouterLink to="/contacts" class="nav-link" active-class="active">Контакты</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.hero-navigation {
  position: fixed;
  top: 24px;
  right: 28px;
  display: flex;
  gap: 8px;
  background-color: var(--color-black);
  padding: 0 16px;
  border-radius: 12px;
  z-index: 1;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  padding: 12px 24px;
  margin: 22px;
  background-color: transparent;
  color: var(--color-primary);
  font-size: 16px;
  font-weight: 500;
  border-radius: 18px;
  transition: all 0.3s ease;
}

.nav-link:hover {
  background-color: var(--color-primary-hover);
}

.nav-link.active {
  background-color: var(--color-primary);
  color:  var(--color-black);
}
</style>