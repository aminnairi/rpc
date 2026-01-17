import { test, expect, beforeAll, afterAll } from "vitest";
import { createHTTPServer } from ".";
import { z } from "zod";

const server = createHTTPServer({
  routes: {
    getTodo: {
      parseInput: input => {
        return z.object({
          identifier: z.string(),
        }).parse(input);
      },
      parseOutput: output => {
        return z.object({
          success: z.literal(true),
          todo: z.object({
            name: z.string(),
          }),
        }).parse(output);
      }
    },
  },
  implementations: {
    getTodo: async () => {
      return {
        success: true,
        todo: {
          name: "Test",
        },
      } as const;
    },
  },
  allowedOrigins: [
    "http://localhost:8000"
  ]
});

beforeAll(() => {
  server.listen(8000, "0.0.0.0");
});

test("createHTTPServer", async () => {
  const response = await fetch("http://localhost:8000/getTodo", {
    method: "POST",
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      identifier: "148cc2da-8d7e-44d1-bb04-9312d9a067ee",
    }),
  });

  expect(response.ok).toStrictEqual(true);
});

afterAll(() => {
  server.close();
})
