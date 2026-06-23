<template>
  <div class="contact-card">
    <h3 class="card-title">{{ title }}</h3>
    
    <div v-if="phones && phones.length" class="phones-list">
      <p v-for="(phone, index) in phones" :key="index" class="phone-item">
        {{ phone }}
      </p>
    </div>

    <div v-if="email" class="email-item">
      <a :href="`mailto:${email}`" class="email-link">{{ email }}</a>
    </div>

    <div v-if="fullName" class="full-name">
      {{ fullName }}
    </div>

    <div v-if="position" class="position">
      {{ position }}
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  title?: string;
  phones?: string[];
  email?: string;
  fullName?: string;
  position?: string;
}>();
</script>

<style scoped>
.contact-card {
  width: 420px;
  height: 220px;
  background-color: var(--color-background);
  border-top: 4px solid var(--color-primary);
  border-bottom: 4px solid var(--color-primary);
  border-radius: 20px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  
  transition: all 0.3s ease;
}

.contact-card:hover {
  transform: scale(1.02);
  border: 4px solid var(--color-primary);
}

.card-title {
  color: var(--color-primary);
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 16px;
  text-align: center;
  line-height: 1.4;
}

.phones-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
}

.phone-item {
  color: var(--color-white);
  font-size: 16px;
  line-height: 1.5;
}

.email-link {
  color: var(--color-primary);
  font-size: 16px;
  text-decoration: none;
  transition: all 0.2s ease;
}

.email-link:hover {
  text-decoration: underline;
}

.full-name {
  color: var(--color-white);
  font-size: 16px;
  line-height: 1.5;
  margin-bottom: 8px;
  text-align: left;
}

.position {
  color: var(--color-white);
  font-size: 16px;
  text-align: left;
}

@media (max-width: 768px) {
  .contact-card {
    width: auto;
    height: auto;
    min-width: 280px;
    max-width: calc(33.333% - 20px);
    padding: 20px;
  }

  .card-title {
    font-size: 16px;
  }

  .phone-item,
  .email-link,
  .full-name {
    font-size: 14px;
  }
}
</style>