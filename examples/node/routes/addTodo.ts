import { createHTTPRoute } from "@aminnairi/rpc";
import z from "zod";

export const [addTodo, implementAddTodo] = createHTTPRoute({
  parseInput: input => {
    return z.object({
      title: z.string(),
    }).parse(input);
  },
  parseOutput: output => {
    return z.union([
      z.object({
        success: z.literal(true),
      }),
      z.object({
        success: z.literal(false),
        error: z.literal("Empty"),
      }),
    ]).parse(output);
  },
})
