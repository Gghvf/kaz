<template>
  <section class="contacts-page">
    <!-- Hero-баннер с CSS-фоном -->
    <div class="hero-banner">
      <h1 class="hero-title">Нужна консультация?</h1>
    </div>

    <!-- Заголовок секции -->
    <h2 class="section-title">Контактные данные ООО «КАЗ»</h2>

    <!-- Контейнер для карточек и карт -->
    <div class="contacts-grid">
      <!-- Верхний ряд: 3 карточки -->
      <div class="row row-top contacts-center">
        <ContactsCard
          title="Продажа асфальтосмесительных установок (АСУ)"
          :phones="[
            '+7 (961) 111-24-17',
            '+7 (905) 618-38-83'
          ]"
          email="mail@koloksha.ru"
        />

        <ContactsCard
          title="Продажа запасных частей"
          :phones="[
            '+7 (961) 111-24-17',
            '+7 (905) 618-38-83'
          ]"
          email="mail@koloksha.ru"
        />

        <ContactsCard
          title="Сервис"
          :phones="[
            '+7 (961) 111-24-17',
            '+7 (915) 750-63-95'
          ]"
          email="asf.srv@mail.ru"
        />
      </div>

      <!-- Средний ряд: 2 карточки (центрированы) -->
      <div class="row row-middle contacts-center">
        <ContactsCard
          title="Отдел снабжения"
          :phones="[
            '+7 (960) 725-89-89'
          ]"
          email="kazsnab@mail.ru"
        />

        <ContactsCard
          title="Экспорт"
          :phones="[
            '+7 (910) 777-73-98'
          ]"
          full-name="Алексей Николаевич Алешин"
          position="руководитель проекта интеграции"
          email="mail@b2b-rus-export.ru"
        />
      </div>

      <!-- Нижний ряд: 2 карты -->
      <div class="row row-bottom contacts-center">
        <AdressCard
          title="Адрес производства"
          address="601212, Владимирская область, Собинский район, поселок Колокша, ул. Советская 12"
        />

        <AdressCard
          title="Адрес представительства"
          address="127253, Москва, ул. Псковская д. 7, корп. 1"
        />
      </div>
    </div>

    <!-- Секция сотрудников и руководство -->
    <h2 class="section-title">Сотрудники и руководство</h2>
    <div class="employees-section">
      
      
      <div class="employees-grid">
        <EmployeeItem
          position="Генеральный директор"
          name="Аралкина Мария Францевна"
          email="mail@koloksha.ru"
        />

        <EmployeeItem
          position="Технический директор"
          name="Мельников Александр Анатольевич"
          email="mel@koloksha.ru"
        />

        <EmployeeItem
          position="Директор по новой технике"
          name="Мешалкин Андрей Викторович"
          email="direktor@koloksha.ru"
        />

        <EmployeeItem
          position="Секретарь"
          name="Лазарева Анна Сергеевна"
          email="info@koloksha.ru"
          phone="8 (4922) 22-25-21, 8 (961) 111-24-17, 8 (961) 111-24-26"
          fax="8 (49242) 376-22"
        />

        <EmployeeItem
          position="Начальник отдела сбыта"
          name="Якуш Владислав Витальевич"
          email="mail@koloksha.ru"
          phone="8 (905) 618-38-83"
        />

        <EmployeeItem
          position="Начальник производства"
          name="Тимофеев Алексей Викторович"
          email="mail@koloksha.ru"
        />

        <EmployeeItem
          position="Начальник отдела снабжения"
          name="Зацепилов Александр Сергеевич"
          email="kazsnab@mail.ru"
          phone="8 (960) 725-89-89"
        />

        <EmployeeItem
          position="Директор ООО «Асфальт-Сервис»"
          name="Сорокин Юрий Андреевич"
          email="asf.srv@mail.ru"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ContactsCard from './ContactsCard.vue';
import AdressCard from './AdressCard.vue';
import EmployeeItem from './EmployeeItem.vue';
</script>

<style scoped>
.contacts-page {
  padding: 40px 20px;
  max-width: 1400px;
  margin: 0 auto;
}

/* Hero-баннер */
.hero-banner {
  text-align: center;
  margin-bottom: 30px;
  height: 350px;
  background-image: url('/src/assets/contactsBG.jpg');
  background-size: cover;
  background-position: center;
  border-radius: 20px;
}

.hero-title {
  padding-top: 5%;
  color: var(--color-white);
  font-size: 42px;
  font-weight: bold;
}

/* Заголовок секции */
.section-title {
  color: var(--color-primary);
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 30px;
  padding-left: 10px;
}

/* Контакты Grid */
.contacts-grid {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 50px;
}

/* Верхний ряд с тремя карточками */
.row-top.contacts-center,
.row-middle.contacts-center,
.row-bottom.contacts-center {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}

/* Сотрудники секция */
.employees-section {
  padding: 30px 40px;
  background-color: var(--color-background);
  border-radius: 20px;
  margin-top: 20px;
  max-width: fit-content;
  margin-left: auto;
  margin-right: auto;
}

.employees-grid {
  display: grid;
  align-items: center;
  grid-template-columns: 1fr;
  gap: 18px;
  padding: 0 20px;
}

.employee-item {
  font-size: 14px;
  line-height: 1.6;
}

.position-column {
  display: flex;
  align-items: center;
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

/* Адаптивность */
@media (max-width: 1200px) {
  .contacts-grid {
    padding-left: 10px;
    padding-right: 10px;
  }

  .row-top,
  .row-middle,
  .row-bottom {
    justify-content: center;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 28px;
  }

  .section-title {
    font-size: 24px;
  }

  .employees-section {
    padding: 20px 15px;
  }

  .employee-item {
    font-size: 13px;
  }

  .position-label {
    min-width: auto;
  }
}

@media (max-width: 480px) {
  .contacts-page {
    padding: 20px 10px;
  }

  .hero-title {
    font-size: 24px;
  }

  .employee-item {
    font-size: 12px;
  }
}
</style>