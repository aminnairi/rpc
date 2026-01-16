import { createRouter } from "@aminnairi/rpc";
import { addTodo } from "./routes/addTodo";
import { getTodos } from "./routes/getTodos";
import { toggleTodo } from "./routes/toggleTodos";
import { clearTodos } from "./routes/clearTodos";

export const router = createRouter({
  addTodo,
  getTodos,
  toggleTodo,
  clearTodos,
});
