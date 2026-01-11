import { createRoute, createRouter } from "@aminnairi/rpc";
import z from "zod";

export const router = createRouter({
  hello: createRoute({
    parseInput: input => {
      return z.object({
        name: z.string(),
      }).parse(input);
    },
    parseOutput: input => {
      return z.object({
        message: z.string(),
      }).parse(input);
    }
  }),
  bye: createRoute({
    parseInput: input => {
      return z.object({
        firstName: z.string(),
      }).parse(input);
    },
    parseOutput: input => {
      return z.object({
        message: z.string(),
      }).parse(input);
    }
  }),
});
