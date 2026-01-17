import { createHTTPRoutes } from "@aminnairi/rpc";
import { addTodo } from "./addTodo";
import { getTodos } from "./getTodos";
import { toggleTodo } from "./toggleTodos";
import { clearTodos } from "./clearTodos";

export const routes = createHTTPRoutes({
  addTodo,
  getTodos,
  toggleTodo,
  clearTodos,
});
