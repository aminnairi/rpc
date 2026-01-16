import { implementClearTodos } from "../routes/clearTodos";
import { state } from "../state";

export const clearTodos = implementClearTodos(async () => {
  state.todos = [];
  return null;
});
