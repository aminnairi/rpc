import { Todo } from "@aminnairi/rpc-example-node/state";
import { router } from "@aminnairi/rpc-example-node/router";
import { createHTTPRequest } from "@aminnairi/rpc-web";
import { ChangeEvent, FormEvent, Fragment, useCallback, useEffect, useState } from "react";
import { Container, TextField, Button, Stack, List, ListItem, ListItemButton, ListItemText, Checkbox, Typography, CircularProgress, AppBar, Toolbar, CssBaseline, Fab, SpeedDial, SpeedDialAction, SpeedDialIcon } from "@mui/material";
import { Edit } from "@mui/icons-material"

const request = createHTTPRequest({
  router,
  url: "http://localhost:8000"
});

export const App = () => {
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [titleError, setTitleError] = useState("");

  const onTitleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
  }, []);

  const getTodos = useCallback(() => {
    setLoading(true);

    request("getTodos", null).then(todos => {
      if (todos instanceof Error) {
        throw new Error
      }

      setTodos(todos);
    }).catch(error => {
      console.error(error);
    }).finally(() => {
      setLoading(false);
    });
  }, []);

  const addTodo = useCallback((event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setTitleError("");

    request("addTodo", {
      title,
    }).then(response => {
      if (response instanceof Error) {
        console.error(response);
        throw new Error
      }

      if (!response.success) {
        setTitleError("Title cannot be empty");
        setLoading(false);
        return;
      }

      setTitle("");
      getTodos();
    }).catch(error => {
      console.error(error);
      setLoading(false);
    });
  }, [title, setLoading]);

  const toggleTodo = useCallback((identifier: string) => {
    setLoading(true);

    request("toggleTodo", {
      identifier
    }).then(() => {
      getTodos();
    }).catch(error => {
      console.error(error);
    });
  }, [getTodos])

  const onClearTodoButtonClicked = useCallback(() => {
    setLoading(true);
    setTitleError("");

    request("clearTodos", null).then(() => {
      getTodos();
    }).catch(error => {
      console.error(error);
    });
  }, []);

  const onTodoClicked = useCallback((identifier: string) => () => {
    toggleTodo(identifier);
  }, []);

  useEffect(() => {
    getTodos();
  }, [getTodos]);

  return (
    <Container maxWidth="sm">
      <CssBaseline />
      <AppBar>
        <Toolbar>
          <Typography variant="h6">
            Tasks
          </Typography>
        </Toolbar>
      </AppBar>
      <Stack spacing={3} justifyContent="center" height="100vh">
        {!loading ? (
          <Fragment>
            <Stack spacing={3} component="form" direction="row" onSubmit={addTodo} justifyContent="center" alignItems="center">
              <TextField label="Title" value={title} onChange={onTitleChange} size="small" error={!!titleError} helperText={titleError ?? "Should not be empty"} />
              <Button type="submit" size="small">
                Add
              </Button>
            </Stack>
            <Button onClick={onClearTodoButtonClicked} size="small">
              Clear
            </Button>
            <List disablePadding>
              {todos.map(todo => (
                <ListItem key={todo.identifier} disablePadding disableGutters>
                  <ListItemButton onClick={onTodoClicked(todo.identifier)}>
                    <Checkbox checked={todo.done} />
                    <ListItemText primary={todo.title} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Fragment>
        ) : (
          <Stack justifyContent="center" alignItems="center" spacing={3}>
            <Typography align="center" variant="h6">
              Loading
            </Typography>
            <Typography align="center">
              Please wait...
            </Typography>
            <CircularProgress />
          </Stack>
        )}
      </Stack>
      <SpeedDial ariaLabel="Actions" icon={<SpeedDialIcon />} sx={{ position: "absolute", right: "30px", bottom: "30px" }}>
        <SpeedDialAction icon={<Edit />} slotProps={{ tooltip: { title: "Add" } }} />
      </SpeedDial>
    </Container>
  );
}
