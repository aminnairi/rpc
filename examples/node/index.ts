import { createHTTPServer } from "@aminnairi/rpc-node";
import { router } from "./router";
import { randomUUID } from "node:crypto";

const port = 8000;
const host = "0.0.0.0";

export interface Todo {
  identifier: string
  title: string
  done: boolean
}

let todos: Todo[] = [];

const server = createHTTPServer({
  router,
  allowedOrigins: [
    "http://localhost:5173"
  ],
  implementations: {
    hello: async ({ name }) => {
      return {
        message: `Hello, ${name}!`,
      };
    },
    bye: async ({ firstName }) => {
      return {
        message: `Bye, ${firstName}!`,
      };
    },
    addTodo: async ({ title }) => {
      todos.push({
        identifier: randomUUID(),
        title,
        done: false,
      });

      return null;
    },
    getTodos: async () => {
      return todos;
    },
    toggleTodo: async ({ identifier }) => {
      todos = todos.map(todo => {
        if (todo.identifier !== identifier) {
          return todo;
        }

        return {
          ...todo,
          done: !todo.done,
        };
      });

      return null;
    }
  },
});

server.listen(port, host, () => {
  console.log(`HTTP server listening on http://${host}:${port}`);
});
