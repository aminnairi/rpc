import { randomUUID } from "crypto";
import { implementAddTodo } from "../routes/addTodo";
import { state } from "../state";

export const addTodo = implementAddTodo(async ({ title }) => {
  if (title.trim().length === 0) {
    return {
      success: false,
      error: "Empty",
    };
  }
  state.todos.push({
    identifier: randomUUID(),
    title,
    done: false,
  });

  return {
    success: true,
  };
});
