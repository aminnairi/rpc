import { implementGetTodos } from "../routes/getTodos";
import { state } from "../state";

export const getTodos = implementGetTodos(async () => {
  return state.todos;
});
