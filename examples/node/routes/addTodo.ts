import { createRoute } from "@aminnairi/rpc";
import z from "zod";

export const [addTodo, implementAddTodo] = createRoute({
  parseInput: input => {
    return z.object({
      title: z.string(),
    }).parse(input);
  },
  parseOutput: output => {
    return z.null().parse(output);
  },
})
