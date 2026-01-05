<template>
  <form class="row" @submit.prevent="onSubmit">
    <input
      v-model="title"
      placeholder="New todo..."
      :disabled="disabled"
      maxlength="80"
    />
    <button :disabled="disabled || !trimmed">Add</button>
  </form>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

const props = defineProps<{ disabled?: boolean }>();
const emit = defineEmits<{ (e: "create", title: string): void }>();

const title = ref("");

const trimmed = computed(() => title.value.trim());

function onSubmit() {
  if (!trimmed.value) return;
  emit("create", trimmed.value);
  title.value = "";
}
</script>

<style scoped>
.row { display: flex; gap: 10px; }
input { flex: 1; padding: 10px; }
button { padding: 10px 14px; }
</style>
