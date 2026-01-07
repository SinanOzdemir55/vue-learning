<script setup lang="ts">
import { h, reactive, ref } from "vue";

const newText = reactive({
  content: "Make me dynamic!",
});
const color = ref<string>("red");
const count = ref<number>(0);
const text = ref<string>("");
const awesome = ref<boolean>(true);
const newTodo = ref<string>("");
let id = 0;

const todos = ref<{ id: number; text: string }[]>([
  { id: id++, text: "Learn HTML" },
  { id: id++, text: "Learn JavaScript" },
  { id: id++, text: "Learn Vue" },
]);

function addTodo() {
  todos.value.push({ id, text: newTodo.value });
  newTodo.value = "";
}

function removeTodo(todo: { id: number; text: string }) {
  todos.value = todos.value.filter((t) => t.id !== todo.id);
}

function onInput(event: Event) {
  const target = event.target as HTMLInputElement;
  text.value = target.value;
}

function toggleColor() {
  color.value = color.value === "red" ? "green" : "red";
  awesome.value = !awesome.value;
}
</script>

<template>
  <form @submit.prevent="addTodo">
    <input v-model="newTodo" required placeholder="new todo" />
    <button>Add Todo</button>
  </form>
  <ul>
    <li v-for="todo in todos" :key="todo.id">
      {{ todo.text }}
      <button @click="removeTodo(todo)">X</button>
    </li>
  </ul>
  <div>
    <h1 v-if="awesome">Vue is awesome!</h1>
    <h1 v-else>Vue is great!</h1>
  </div>

  <div>
    <input :value="text" @input="onInput" placeholder="Type here" />
    <p>{{ text }}</p>
  </div>
  <div class="counter">
    <button @click="count--">-</button>
    <div>{{ count }}</div>
    <button @click="count++">+</button>
  </div>
  <button @click="newText.content = 'Content changed!'">Change Content</button>
  <h1>{{ newText.content }}</h1>
  <button @click="toggleColor">Toggle Color</button>
  <h1 :class="color">Make me {{ color ? "red" : "green" }}</h1>
</template>
<style>
.red {
  color: red;
}
.green {
  color: green;
}
.counter {
  margin-top: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>
