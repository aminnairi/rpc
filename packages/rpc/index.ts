export type InputParser<Input> = (value: unknown) => Input

export type OutputParser<Output> = (value: unknown) => Output

export interface Route<Input, Output> {
  parseInput: InputParser<Input>
  parseOutput: OutputParser<Output>
}

export const createRoute = <Input, Output>(route: Route<Input, Output>): Route<Input, Output> => {
  return route;
};

export const createRoutes = <Routes extends Route<unknown, unknown>>(routes: Routes): Routes => {
  return routes;
}

export interface Router<Routes extends Record<string, Route<unknown, unknown>>> {
  routes: Routes
}

export const createRouter = <Routes extends Record<string, Route<unknown, unknown>>>(routes: Routes): Router<Routes> => {
  return {
    routes,
  };
};
