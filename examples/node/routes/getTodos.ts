import { createHTTPRoute } from "@aminnairi/rpc";
import z from "zod";

export const [getTodos, implementGetTodos] = createHTTPRoute({
  parseInput: input => {
    return z.null().parse(input);
  },
  parseOutput: output => {
    return z.array(z.object({
      identifier: z.string(),
      title: z.string(),
      done: z.boolean(),
    })).parse(output);
  },
});
