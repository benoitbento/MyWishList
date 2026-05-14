import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import CreateList from '../views/CreateList.vue';
import Search from '../views/Search.vue';
import Help from '../views/Help.vue';
import Share from '../views/Share.vue';
import Examples from '../views/Examples.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: Home,
  },
  {
    path: '/examples',
    name: 'examples',
    component: Examples,
  },
  {
    path: '/create',
    name: 'create-list',
    component: CreateList,
  },
  {
    path: '/search',
    name: 'search',
    component: Search,
  },
  {
    path: '/help',
    name: 'help',
    component: Help,
  },
  {
    path: '/share',
    name: 'share',
    component: Share,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;