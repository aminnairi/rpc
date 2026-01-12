import { createHTTPServer } from "@aminnairi/rpc-node";
import { router } from "./router";

const port = 8000;
const host = "0.0.0.0";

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
  },
});

server.listen(port, host, () => {
  console.log(`HTTP server listening on http://${host}:${port}`);
});
