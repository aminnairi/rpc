import { createRoute, createRouter } from "@aminnairi/rpc";
import z from "zod";

export const router = createRouter({
  addTodo: createRoute({
    parseInput: input => {
      return z.object({
        title: z.string(),
      }).parse(input);
    },
    parseOutput: output => {
      return z.null().parse(output);
    },
  }),
  getTodos: createRoute({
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
  }),
  toggleTodo: createRoute({
    parseInput: input => {
      return z.object({
        identifier: z.string(),
      }).parse(input);
    },
    parseOutput: output => {
      return z.null().parse(output);
    }
  }),
  clearTodos: createRoute({
    parseInput: input => {
      return z.null().parse(input);
    },
    parseOutput: output => {
      return z.null().parse(output);
    }
  }),
});
