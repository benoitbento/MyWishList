<template>
  <div class="examples-form">
    <h2>Ajouter une envie</h2>

    <div class="form-grid">
      <label>
        Titre
        <input v-model="newItem.title" placeholder="Titre" />
      </label>

      <label>
        Description
        <textarea v-model="newItem.description" placeholder="Description"></textarea>
      </label>

      <label>
        Prix
        <input v-model.number="newItem.price" type="number" min="0" step="0.01" placeholder="Prix" />
      </label>

      <label>
        Adresse URL
        <input v-model="newItem.adresseurl" type="url" placeholder="https://..." />
      </label>

      <label>
        Image URL
        <input v-model="newItem.imageurl" type="url" placeholder="https://..." />
      </label>
    </div>

    <div class="actions">
      <button @click="addItem">Ajouter</button>
      <p class="error" v-if="errorMessage">{{ errorMessage }}</p>
    </div>

    <div class="list-overview">
      <h3>Liste des envies ({{ items.length }})</h3>
      <ul>
        <li v-for="(item, index) in items" :key="index">
          <div class="item-details">
            <h4>{{ item.title }}</h4>
            <p>{{ item.description }}</p>
            <p class="price">Prix : {{ item.price.toFixed(2) }} €</p>
            <p>
              <a :href="item.adresseurl" target="_blank" rel="noopener">Voir l'adresse</a>
            </p>
            <img v-if="item.imageurl" :src="item.imageurl" :alt="item.title" />
          </div>
          <button class="remove-btn" @click="removeItem(index)">Supprimer</button>
        </li>
      </ul>
    </div>
  </div>
</template>


<script setup lang="ts">
import { reactive, ref } from 'vue';

interface Cadeaux {
  title: string;
  description: string;
  price: number;
  adresseurl: string;
  imageurl: string;
}

const newItem = reactive<Cadeaux>({
  title: '',
  description: '',
  price: 0,
  adresseurl: '',
  imageurl: '',
});

const items = ref<Cadeaux[]>([
  {
    title: 'Pomme',
    description: 'Besoin de pommes fraîches pour la recette.',
    price: 2.5,
    adresseurl: 'https://example.com/pomme',
    imageurl: 'https://via.placeholder.com/140x100.png?text=Pomme',
  },
  {
    title: 'Banane',
    description: 'Envie de bananes pour le petit-déjeuner.',
    price: 1.8,
    adresseurl: 'https://example.com/banane',
    imageurl: 'https://via.placeholder.com/140x100.png?text=Banane',
  },
]);

const errorMessage = ref('');

const isValidUrl = (value: string) => {
  try {
    const url = new URL(value.trim());
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

const resetNewItem = () => {
  newItem.title = '';
  newItem.description = '';
  newItem.price = 0;
  newItem.adresseurl = '';
  newItem.imageurl = '';
};

const addItem = () => {
  if (
    !newItem.title.trim() ||
    !newItem.description.trim() ||
    newItem.price < 0 ||
    !isValidUrl(newItem.adresseurl) ||
    !isValidUrl(newItem.imageurl)
  ) {
    errorMessage.value = 'Veuillez remplir tous les champs et saisir des URL valides (http(s)).';
    return;
  }

  items.value.push({
    title: newItem.title.trim(),
    description: newItem.description.trim(),
    price: newItem.price,
    adresseurl: newItem.adresseurl.trim(),
    imageurl: newItem.imageurl.trim(),
  });

  errorMessage.value = '';
  resetNewItem();
};

const removeItem = (index: number) => {
  items.value.splice(index, 1);
};
</script>

<style scoped>
.examples-form {
  max-width: 840px;
  margin: 0 auto;
}

.form-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  margin-bottom: 1rem;
}

label {
  display: flex;
  flex-direction: column;
  font-weight: 600;
}

input,
textarea {
  margin-top: 0.4rem;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.6rem;
  font-size: 1rem;
}

textarea {
  min-height: 96px;
  resize: vertical;
}

.actions {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}

button {
  background: #3b82f6;
  border: none;
  color: white;
  padding: 0.8rem 1.2rem;
  border-radius: 0.75rem;
  cursor: pointer;
}

button:hover {
  opacity: 0.95;
}

.error {
  color: #b91c1c;
}

.list-overview ul {
  list-style: none;
  padding: 0;
}

.list-overview li {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: flex-start;
  border: 1px solid #e5e7eb;
  padding: 1rem;
  border-radius: 0.9rem;
  margin-bottom: 1rem;
  background: #ffffff;
}

.item-details h4 {
  margin: 0 0 0.4rem;
}

.item-details p {
  margin: 0.25rem 0;
}

.price {
  font-weight: 700;
}

.item-details img {
  display: block;
  max-width: 160px;
  width: 100%;
  border-radius: 0.75rem;
  margin-top: 0.8rem;
}

.remove-btn {
  background: #ef4444;
}
</style>