<script setup>
import HelloWorld from './components/HelloWorld.vue'
import Navbar from './components/Navbar.vue';

</script>

<template>
    <Navbar logoText="Ma Liste d'Envies" />
  <RouterView />

  <HelloWorld />
</template>
