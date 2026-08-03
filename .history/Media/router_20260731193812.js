import { createRouter, createWebHistory } from 'vue-router';
import LoginPage from '../components/LoginPage.vue';
import User1Dashboard from '../components/User1Dashboard.vue';
import User2Dashboard from '../components/User2Dashboard.vue';
import User3Dashboard from '../components/User3Dashboard.vue';

const routes = [
  { path: '/', component: LoginPage },
  { path: '/user1', component: User1Dashboard },
  { path: '/user2', component: User2Dashboard },
  { path: '/user3', component: User3Dashboard },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
