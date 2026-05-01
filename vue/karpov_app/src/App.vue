<script setup>
import Clicker from './components/Clicker.vue';

//task 9
const handleAlert = (n) => {
  alert(`Clicker ${n} clicked!`);
};
</script>

<template>
  <div>
    <h1>100 Vue Clickers</h1>
    <Clicker 
      v-for="n in 100" 
      :key="n" 
      :amount="1" 
      @button-clicked="handleAlert(n)"
    >
      <button>Clicker Button {{ n }}</button>
    </Clicker>
  </div>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
