<template>
  <div class="employee-item">
    <div class="position-column">
      <span class="position-label">{{ position }}</span>
    </div>
    
    <div class="info-column">
      <span v-if="name" class="name">{{ name }}</span>
      <span v-if="email" class="email">{{ email }}</span>
      <div v-if="phone" class="phones">
        <span v-for="(p, idx) in phone.split(',')" :key="idx" class="phone">{{ p.trim() }}</span>
      </div>
      <div v-if="fax" class="fax">{{ fax }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  position: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    default: '',
  },
  email: {
    type: String,
    default: '',
  },
  phone: {
    type: String,
    default: '',
  },
  fax: {
    type: String,
    default: '',
  },
});
</script>

<style scoped>
.employee-item {
  display: flex;
  gap: 20px;
  font-size: 14px;
}

.position-column {
  min-width: 250px;
}

.position-label {
  color: var(--color-primary);
  font-weight: bold;
}

.info-column {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.name {
  color: var(--color-white);
  font-size: 15px;
}

.email {
  color: var(--color-primary);
}

.phone,
.fax {
  color: var(--color-white);
}
</style>