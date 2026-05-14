<script setup>

</script>
<template>
  <div>
    <!-- Champ pour ajouter un nouvel élément -->
    <input
      v-model="newItem"
      @keyup.enter="addItem"
      placeholder="Ajouter un élément"
    />
    <button @click="addItem">Ajouter</button>

    <!-- Liste dynamique -->
    <ul>
      <li v-for="(item, index) in items" :key="index">
        {{ item }}
        <button @click="removeItem(index)">Supprimer</button>
      </li>
    </ul>

    <!-- Affichage du nombre d'éléments -->
    <p>Nombre d'éléments : {{ items.length }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      newItem: "", // Champ pour le nouvel élément
      items: ["Pomme", "Banane", "Orange"], // Liste initiale
    };
  },
  methods: {
    // Ajouter un élément à la liste
    addItem() {
      if (this.newItem.trim() !== "") {
        this.items.push(this.newItem.trim());
        this.newItem = ""; // Réinitialiser le champ
      }
    },
    // Supprimer un élément de la liste
    removeItem(index) {
      this.items.splice(index, 1);
    },
  },
};
</script>

<style scoped>
ul {
  list-style-type: none;
  padding: 0;
}
li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px;
  border-bottom: 1px solid #eee;
}
button {
  margin-left: 10px;
  cursor: pointer;
}
</style>