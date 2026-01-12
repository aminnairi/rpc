import { router } from "@aminnairi/rpc-example-node/router";
import { createHTTPRequest } from "@aminnairi/rpc-web";
import { useEffect, useState } from "react";

const request = createHTTPRequest({
  router,
  url: "http://localhost:8000"
});

export const App = () => {
  const [message, setMessage] = useState("");

  useEffect(() => {
    request("hello", {
      name: "Amin"
    }).then(response => {
      if (response instanceof Error) {
        setMessage("Failed to get a message from the backend.");
      } else {
        setMessage(response.message);
      }
    });
  }, []);

  return (
    <p>Message from backend: {message}</p>
  );
}
