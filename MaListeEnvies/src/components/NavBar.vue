<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const navLinks = ref([
  { name: "Accueil", path: "/" },
  { name: "Exemples", path: "/examples" },
])

const props = defineProps({
  logoText: {
    type: String,
    default: "Ma Liste d'Envies",
  },
})

const getIconClass = (name) => {
  const icons = {
    "Accueil": "fas fa-home",
    "Exemples": "fas fa-list",
  }
  return icons[name] || "fas fa-link"
}
</script>

<template>
  <nav class="navbar">
    <div class="container">
      <RouterLink to="/" class="logo">
        <span class="logo-icon">📋</span> {{ logoText }}
      </RouterLink>
      <ul class="nav-links">
        <li v-for="link in navLinks" :key="link.path">
          <RouterLink :to="link.path" class="nav-link">
            <i :class="getIconClass(link.name)"></i> {{ link.name }}
          </RouterLink>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

.navbar {
  background: linear-gradient(90deg, #1a1a1a 0%, #2d2d2d 100%);
  color: white;
  padding: 1rem 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  font-family: 'Poppins', sans-serif;
}

.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.5rem;
  font-weight: 600;
  color: #bb86fc;
  text-decoration: none;
}

.logo-icon {
  font-size: 1.8rem;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 2rem;
  margin: 0;
  padding: 0;
}

.nav-links li {
  margin: 0;
}

.nav-link {
  color: white;
  text-decoration: none;
  font-size: 1rem;
  font-weight: 500;
  padding: 0.5rem 0;
  position: relative;
  transition: all 0.3s ease;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background-color: #bb86fc;
  transition: width 0.3s ease;
}

.nav-link:hover::after {
  width: 100%;
}

.nav-link.router-link-exact-active {
  color: #4CAF50;
  font-weight: 600;
}

.nav-link.router-link-exact-active::after {
  background-color: #4CAF50;
  width: 100%;
}
</style>