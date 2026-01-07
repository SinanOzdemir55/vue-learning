import { createRouter, createWebHistory } from "vue-router";
import TodosPage from "../pages/TodosPage.vue";
import Test from "../pages/Test.vue";

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", redirect: "/todos" },
    { path: "/todos", component: TodosPage },
    { path: "/test", component: Test },
    { path: "/form", component: () => import("../pages/Form.vue") },
    { path: "/FetchRepos", component: () => import("../pages/FetchRepos.vue") },
    { path: "/Tutor", component: () => import("../pages/Tutor.vue") },
  ],
});
