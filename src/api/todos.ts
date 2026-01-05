import { CreateTodoDto, Todo, UpdateTodoDto } from "../types/todo";
import { http } from "./http";

export function listTodos(signal?: AbortSignal) {
  return http<Todo[]>("/todos?_limit=20", { signal });
}

export function createTodo(dto: CreateTodoDto) {
  return http<Todo>("/todos", { method: "POST", body: dto });
}

export function updateTodo(id: number, dto: UpdateTodoDto) {
  return http<Todo>(`/todos/${id}`, { method: "PUT", body: dto });
}

export function patchTodo(id: number, dto: UpdateTodoDto) {
  return http<Todo>(`/todos/${id}`, { method: "PATCH", body: dto });
}

export function deleteTodo(id: number) {
  return http<void>(`/todos/${id}`, { method: "DELETE" });
}
