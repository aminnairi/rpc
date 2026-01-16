import { randomUUID } from "crypto";
import { implementAddTodo } from "../routes/addTodo";
import { state } from "../state";

export const addTodo = implementAddTodo(async ({ title }) => {
  state.todos.push({
    identifier: randomUUID(),
    title,
    done: false,
  });

  return null;
});
