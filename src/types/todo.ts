export type Todo = {
  userId?: number;
  id: number;
  title: string;
  completed: boolean;
};

export type CreateTodoDto = {
  title: string;
  completed?: boolean;
  userId?: number;
};

export type UpdateTodoDto = Partial<Pick<Todo, "title" | "completed">>;
