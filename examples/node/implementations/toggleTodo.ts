import { state } from "../state";
import { implementToggleTodo } from "../routes/toggleTodos";

export const toggleTodo = implementToggleTodo(async ({ identifier }) => {
  state.todos = state.todos.map(todo => {
    if (todo.identifier !== identifier) {
      return todo;
    }

    return {
      ...todo,
      done: !todo.done,
    };
  });

  return null;
});
