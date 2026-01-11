import { createRoot } from "react-dom/client";
import { router } from "@aminnairi/rpc-example-node/router";
import { createHTTPRequest } from "@aminnairi/rpc-web";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

createRoot(rootElement).render(
  <h1>Hello </h1>
);

const request = createHTTPRequest({
  router,
  url: "http://localhost:8000"
});

request("hello", {
  name: "Amin"
});

const output = await request("bye", {
  firstName: "Anwar"
});
