<template>
  <main class="wrap">
    <header class="top">
      <h1>Todos (CRUD + API)</h1>
      <button @click="fetchTodos" :disabled="loading">Reload</button>
    </header>

    <p v-if="error" class="err">Error: {{ error }}</p>

    <TodoForm :disabled="loading" @create="addTodo" />

    <p v-if="loading">Loading...</p>

   <TodoList
  :todos="todos"
  @toggle="toggleTodo"
  @rename="onRename"
  @remove="removeTodo"
/>
  </main>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useTodos } from "../composables/useTodos";
import TodoForm from "../components/todos/TodoForm.vue";
import TodoList from "../components/todos/TodoList.vue";


function onRename(payload: { id: number; title: string }) {
  return renameTodo(payload.id, payload.title);
}

const { todos, loading, error, fetchTodos, addTodo, toggleTodo, renameTodo, removeTodo } =
  useTodos();

onMounted(() => {
  fetchTodos();
});
</script>

<style scoped>
.wrap { max-width: 720px; margin: 0 auto; padding: 24px; }
.top { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.err { color: #b00020; }
button { padding: 8px 12px; }
</style>
