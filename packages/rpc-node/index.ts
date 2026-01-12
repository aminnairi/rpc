import { createServer, IncomingMessage, ServerResponse } from "node:http";
import type { InputParser, OutputParser, Route, Router } from "@aminnairi/rpc"

const getBody = async (request: IncomingMessage) => {
  try {

    let body = "";

    for await (const chunk of request) {
      body += chunk;
    }

    return JSON.parse(body);
  } catch {
    return null;
  }
}

export type Implementation<ParseInput extends InputParser<unknown>, ParseOutput extends OutputParser<unknown>> = (input: ReturnType<ParseInput>) => Promise<ReturnType<ParseOutput>>

export type Implementations<Routes extends Record<string, Route<unknown, unknown>>> = {
  [RouteName in keyof Routes]: Implementation<Routes[RouteName]["parseInput"], Routes[RouteName]["parseOutput"]>
}

export interface CreateHTTPServerOptions<Routes extends Record<string, Route<unknown, unknown>>> {
  router: Router<Routes>
  implementations: Implementations<Routes>
  allowedOrigins?: Array<string>
}

export const createHTTPServer = <Routes extends Record<string, Route<unknown, unknown>>>(options: CreateHTTPServerOptions<Routes>) => {
  const server = createServer(async (request: IncomingMessage, response: ServerResponse) => {
    try {
      response.setHeader("Access-Control-Allow-Headers", "Content-Type,Accept");

      const allowedOrigins = options.allowedOrigins ?? [];

      const allowedOrigin = allowedOrigins.find(allowedOrigin => {
        return allowedOrigin === request.headers.origin;
      });

      if (allowedOrigin) {
        response.setHeader("Access-Control-Allow-Origin", allowedOrigin);
      }

      const method = (request.method ?? "").trim().toUpperCase();

      if (method === "OPTIONS") {
        response.statusCode = 200;
        response.end();
        return;
      }

      const url = new URL(`http://localhost${request.url}`);

      if (method !== "POST") {
        response.statusCode = 405;
        response.end("Method not allowed");
        return;
      }

      for (const routeName in options.router.routes) {
        if (`/${routeName}` !== url.pathname) {
          response.statusCode = 404;
          response.end("Route not found");
          return;
        }

        const route = options.router.routes[routeName];

        if (!route) {
          response.statusCode = 404;
          response.end("Route not found");
          return;
        }

        for (const implementationName in options.implementations) {
          if (`/${implementationName}` !== url.pathname) {
            response.statusCode = 404;
            response.end("Route not found");
            return;
          }

          const implementation = options.implementations[implementationName];

          if (!implementation) {
            response.statusCode = 404;
            response.end("Route not found");
            return;
          }

          const requestBody = await getBody(request);
          const routeInput = route.parseInput(requestBody);
          const routeOutput = await implementation(routeInput as any);
          const responseBody = route.parseOutput(routeOutput);

          response.statusCode = 200;
          response.setHeader("Content-Type", "application/json");
          response.end(JSON.stringify(responseBody));
          return;
        }
      }
    } catch (error) {
      response.statusCode = 500;
      response.end(String(error));
    }
  });

  return server;
}
