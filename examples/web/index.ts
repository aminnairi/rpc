import { router } from "@aminnairi/rpc-example-node/router";
import { createHTTPRequest } from "@aminnairi/rpc-web";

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
