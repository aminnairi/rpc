export interface Todo {
  identifier: string
  title: string
  done: boolean
}

export interface State {
  todos: Todo[]
}

export let state: State = {
  todos: []
};
