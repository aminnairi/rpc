import { createHTTPRoute } from "@aminnairi/rpc";
import z from "zod";

export const [clearTodos, implementClearTodos] = createHTTPRoute({
  parseInput: input => {
    return z.null().parse(input);
  },
  parseOutput: output => {
    return z.null().parse(output);
  }
});
