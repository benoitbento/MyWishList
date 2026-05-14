<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router';

const navLinks = ref([
  { name: "Accueil", path: "/" },
  { name: "Exemples", path: "/examples" },
  { name: "Créer une liste", path: "/create" },
  { name: "Rechercher", path: "/search" },
  { name: "Aide", path: "/help" },
  { name: "Partager", path: "/share" },
]);
const props = defineProps({
  logoText: {
    type: String,
    default: "Ma Liste Envies",
  },
});
</script>
<template>
  <nav class="navbar">
    <div class="container">
      <RouterLink to="/" class="logo">{{ logoText }}</RouterLink>
      <ul class="nav-links">
        <li v-for="link in navLinks" :key="link.path">
          <RouterLink :to="link.path">{{ link.name }}</RouterLink>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
/* ... (styles précédents) ... */
.nav-links a.router-link-exact-active {
  color: #4CAF50;
  font-weight: bold;
  border-bottom: 2px solid #4CAF50;
}
</style>


