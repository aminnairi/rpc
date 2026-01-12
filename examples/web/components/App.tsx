import { Todo } from "@aminnairi/rpc-example-node";
import { router } from "@aminnairi/rpc-example-node/router";
import { createHTTPRequest } from "@aminnairi/rpc-web";
import { ChangeEvent, FormEvent, useCallback, useEffect, useState } from "react";
import { Container, TextField, Button, Stack, List, ListItem, ListItemButton, ListItemText, Checkbox } from "@mui/material";

const request = createHTTPRequest({
  router,
  url: "http://localhost:8000"
});

export const App = () => {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  const onTitleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
  }, []);

  const getTodos = useCallback(() => {
    request("getTodos", null).then(todos => {
      if (todos instanceof Error) {
        throw new Error
      }

      setTodos(todos);
    }).catch(error => {
      console.error(error);
    });
  }, []);

  const addTodo = useCallback((event: FormEvent) => {
    event.preventDefault();

    request("addTodo", {
      title,
    }).then(response => {
      if (response instanceof Error) {
        throw new Error
      }

      getTodos();
    }).catch(error => {
      console.error(error);
    });
  }, [title]);

  const toggleTodo = useCallback((identifier: string) => {
    request("toggleTodo", {
      identifier
    }).then(() => {
      getTodos();
    }).catch(error => {
      console.error(error);
    });
  }, [getTodos])

  const onTodoClicked = useCallback((identifier: string) => () => {
    toggleTodo(identifier);
  }, []);

  useEffect(() => {
    getTodos();
  }, [getTodos]);

  return (
    <Container>
      <Stack spacing={3} justifyContent="center" height="100vh">
        <Stack spacing={3} component="form" direction="row" onSubmit={addTodo} justifyContent="center" alignItems="center">
          <TextField label="Title" value={title} onChange={onTitleChange} size="small" />
          <Button type="submit" size="small">
            Add
          </Button>
        </Stack>
        <List>
          {todos.map(todo => (
            <ListItem key={todo.identifier}>
              <ListItemButton onClick={onTodoClicked(todo.identifier)}>
                <Checkbox checked={todo.done} />
                <ListItemText primary={todo.title} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Stack>
    </Container>
  );
}
