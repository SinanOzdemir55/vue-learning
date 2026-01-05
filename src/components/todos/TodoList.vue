<template>
  <ul class="list">
    <TodoItem
      v-for="t in todos"
      :key="t.id"
      :todo="t"
      @toggle="emit('toggle', $event)"
      @rename="emit('rename', $event)"
      @remove="emit('remove', $event)"
    />
  </ul>
</template>

<script setup lang="ts">
import { Todo } from "../../types/todo";
import TodoItem from "./TodoItem.vue";

defineProps<{ todos: Todo[] }>();

const emit = defineEmits<{
  (e: "toggle", id: number): void;
  (e: "rename", payload: { id: number; title: string }): void;
  (e: "remove", id: number): void;
}>();
</script>

<style scoped>
.list { list-style: none; padding: 0; margin: 0; }
</style>
