<template>
  <li class="item">
    <input type="checkbox" :checked="todo.completed" @change="emit('toggle', todo.id)" />

    <div class="content">
      <template v-if="editing">
        <input
          v-model="draft"
          @keydown.enter="save"
          @keydown.esc="cancel"
          autofocus
        />
        <div class="actions">
          <button type="button" @click="save" :disabled="!draft.trim()">Save</button>
          <button type="button" @click="cancel">Cancel</button>
        </div>
      </template>

      <template v-else>
        <span :class="{ done: todo.completed }" @dblclick="startEdit">
          {{ todo.title }}
        </span>
        <div class="actions">
          <button type="button" @click="startEdit">Edit</button>
          <button type="button" @click="emit('remove', todo.id)">Delete</button>
        </div>
      </template>
    </div>
  </li>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { Todo } from "../../types/todo";

const props = defineProps<{ todo: Todo }>();
const emit = defineEmits<{
  (e: "toggle", id: number): void;
  (e: "rename", payload: { id: number; title: string }): void;
  (e: "remove", id: number): void;
}>();

const editing = ref(false);
const draft = ref("");

function startEdit() {
  editing.value = true;
  draft.value = props.todo.title;
}

function cancel() {
  editing.value = false;
  draft.value = "";
}

function save() {
  const title = draft.value.trim();
  if (!title) return;
  editing.value = false;
  emit("rename", { id: props.todo.id, title });
}
</script>

<style scoped>
.item { display: flex; gap: 12px; padding: 10px 0; border-bottom: 1px solid #eee; }
.content { display: flex; justify-content: space-between; gap: 12px; width: 100%; align-items: center; }
.done { text-decoration: line-through; opacity: 0.6; }
.actions { display: flex; gap: 8px; }
input[type="checkbox"] { margin-top: 4px; }
</style>
