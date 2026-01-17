export type InputParser<Input> = (value: unknown) => Input

export type OutputParser<Output> = (value: unknown) => Output

export interface HTTPRoute<Input, Output> {
  parseInput: InputParser<Input>
  parseOutput: OutputParser<Output>
}

export type Implementation<Input, Output> = (input: Input) => Promise<Output>

export type CreateImplementation<Input, Output> = (implementation: Implementation<Input, Output>) => Implementation<Input, Output>

export const createHTTPRoute = <Input, Output>(route: HTTPRoute<Input, Output>): [HTTPRoute<Input, Output>, CreateImplementation<Input, Output>] => {
  const createImplementation = (implementation: (input: Input) => Promise<Output>) => {
    return implementation
  };

  return [route, createImplementation];
};

export const createHTTPRoutes = <Routes extends Record<string, HTTPRoute<unknown, unknown>>>(routes: Routes): Routes => {
  return routes;
}
