import { createRoute } from "@aminnairi/rpc";
import z from "zod";

export const [toggleTodo, implementToggleTodo] = createRoute({
  parseInput: input => {
    return z.object({
      identifier: z.string(),
    }).parse(input);
  },
  parseOutput: output => {
    return z.null().parse(output);
  }
});
