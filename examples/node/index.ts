import { createHTTPServer } from "@aminnairi/rpc-node";
import { routes } from "./routes";
import { addTodo } from "./implementations/addTodo";
import { getTodos } from "./implementations/getTodos";
import { toggleTodo } from "./implementations/toggleTodo";
import { clearTodos } from "./implementations/clearTodos";

const port = 8000;
const host = "0.0.0.0";

const server = createHTTPServer({
  routes,
  allowedOrigins: [
    "http://localhost:5173"
  ],
  implementations: {
    addTodo,
    getTodos,
    toggleTodo,
    clearTodos,
  },
});

server.listen(port, host, () => {
  console.log(`HTTP server listening on http://${host}:${port}`);
});
