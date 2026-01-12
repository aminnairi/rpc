import type { Route, Router } from "@aminnairi/rpc";

export class UnexpectedError extends Error {
  public override readonly name = "UnexpectedError";

  public constructor(public readonly error: unknown) {
    super();
  }
}

export class BadResponseError extends Error {
  public override readonly name = "BadResponseError";

  public constructor(public readonly statusCode: number, public readonly statusText: string) {
    super();
  }
}

export class UnknownRouteError extends Error {
  public override readonly name = "UnknownRouteError";

  public constructor(public readonly route: string) {
    super();
  }
}

export class CancelError extends Error {
  public override readonly name = "CancelError";
}

export interface CreateHTTPRequestOptions<Routes extends Record<string, Route<unknown, unknown>>> {
  router: Router<Routes>,
  url: string
}

export const createHTTPRequest = <Routes extends Record<string, Route<unknown, unknown>>>(options: CreateHTTPRequestOptions<Routes>) => {
  return async <RouteName extends keyof Routes>(routeName: RouteName, parameters: ReturnType<Routes[RouteName]["parseInput"]>, signal?: AbortSignal) => {
    try {
      const response = await fetch(`${options.url}/${String(routeName)}`, {
        signal: signal ?? null,
        method: "POST",
        headers: {
          "Content-Type": "applications/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(parameters),
      });

      if (!response.ok) {
        const text = await response.text();
        return new BadResponseError(response.status, text);
      }

      const body = await response.json();
      const route = options.router.routes[routeName];

      if (!route) {
        return new UnknownRouteError(String(routeName));
      }

      const parsedOutput = route.parseOutput(body);
      return parsedOutput as ReturnType<Routes[RouteName]["parseOutput"]>;
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return new CancelError;
      }

      return new UnexpectedError(error);
    }
  }
}
