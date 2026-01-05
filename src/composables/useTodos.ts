import { ref } from "vue";
import { Todo } from "../types/todo";
import * as api from "../api/todos";

export function useTodos() {
  const todos = ref<Todo[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  let controller: AbortController | null = null;

  async function fetchTodos() {
    controller?.abort();
    controller = new AbortController();

    loading.value = true;
    error.value = null;

    try {
      const data = await api.listTodos(controller.signal);
      todos.value = data;
    } catch (e) {
      if ((e as any)?.name !== "AbortError") {
        error.value = (e as Error).message ?? "Unknown error";
      }
    } finally {
      loading.value = false;
    }
  }

  async function addTodo(title: string) {
    const tempId = -Date.now();
    const optimistic: Todo = { id: tempId, title, completed: false, userId: 1 };
    todos.value = [optimistic, ...todos.value];

    try {
      const created = await api.createTodo({ title, completed: false, userId: 1 });
      // jsonplaceholder genelde id döndürür; döndürmezse tempId kalsın
      todos.value = todos.value.map((t) => (t.id === tempId ? { ...t, ...created } : t));
    } catch (e) {
      todos.value = todos.value.filter((t) => t.id !== tempId);
      error.value = (e as Error).message ?? "Create failed";
    }
  }

  async function toggleTodo(id: number) {
    const idx = todos.value.findIndex((t) => t.id === id);
    if (idx < 0) return;

    const prev = todos.value[idx];
    const next = { ...prev, completed: !prev.completed };
    todos.value[idx] = next;

    try {
      await api.patchTodo(id, { completed: next.completed });
    } catch (e) {
      todos.value[idx] = prev; // rollback
      error.value = (e as Error).message ?? "Update failed";
    }
  }

  async function renameTodo(id: number, title: string) {
    const idx = todos.value.findIndex((t) => t.id === id);
    if (idx < 0) return;

    const prev = todos.value[idx];
    const next = { ...prev, title };
    todos.value[idx] = next;

    try {
      await api.patchTodo(id, { title });
    } catch (e) {
      todos.value[idx] = prev; // rollback
      error.value = (e as Error).message ?? "Rename failed";
    }
  }

  async function removeTodo(id: number) {
    const prev = todos.value;
    todos.value = todos.value.filter((t) => t.id !== id);

    try {
      await api.deleteTodo(id);
    } catch (e) {
      todos.value = prev; // rollback
      error.value = (e as Error).message ?? "Delete failed";
    }
  }

  return {
    todos,
    loading,
    error,
    fetchTodos,
    addTodo,
    toggleTodo,
    renameTodo,
    removeTodo,
  };
}
