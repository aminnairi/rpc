import { z } from "zod";
import { expect, test } from "vitest";
import { createHTTPRoutes } from ".";
import { createHTTPRoute } from ".";

test("createHTTPRoute", async () => {
  const [route, implement] = createHTTPRoute({
    parseInput: input => {
      return z.object({
        email: z.string(),
      }).parse(input);
    },
    parseOutput: output => {
      return z.object({
        success: z.literal(true),
        email: z.string(),
      }).parse(output);
    },
  });

  const implementation = implement(async ({ email }) => {
    return {
      email,
      success: true,
    };
  });

  expect(route.parseInput({ email: "email@domain.com" })).toStrictEqual({
    email: "email@domain.com",
  });

  expect(route.parseOutput({ email: "email@domain.com", success: true })).toStrictEqual({
    success: true,
    email: "email@domain.com",
  });

  const output = await implementation({ email: "email@domain.com" });

  expect(output.email).toStrictEqual("email@domain.com");

  expect(output.success).toStrictEqual(true);
});

test("createHTTPRoutes", () => {
  const routes = createHTTPRoutes({
    createUser: {
      parseInput: input => {
        return z.object({
          email: z.string(),
        }).parse(input);
      },
      parseOutput: output => {
        return z.object({
          success: z.literal(true),
        }).parse(output);
      },
    },
  });

  expect(routes.createUser.parseInput({ email: "email@domain.com" })).toStrictEqual({
    email: "email@domain.com",
  });

  expect(routes.createUser.parseOutput({ success: true })).toStrictEqual({
    success: true,
  });
});
