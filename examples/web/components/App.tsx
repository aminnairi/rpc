import { Todo } from "@aminnairi/rpc-example-node/state";
import { routes } from "@aminnairi/rpc-example-node/routes";
import { createHTTPRequest } from "@aminnairi/rpc-web";
import { ChangeEvent, FormEvent, useCallback, useEffect, useState } from "react";
import { Container, TextField, Button, Stack, List, ListItem, ListItemButton, ListItemText, Checkbox, Typography, AppBar, Toolbar, CssBaseline, SpeedDial, SpeedDialAction, SpeedDialIcon, Modal, Paper, Backdrop } from "@mui/material";
import { AddCircle, Checklist, DeleteForever, Edit } from "@mui/icons-material"

const request = createHTTPRequest({
  routes,
  url: "http://localhost:8000"
});

export const App = () => {
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [titleError, setTitleError] = useState("");
  const [addTodoModalOpened, setAddTodoModalOpened] = useState(false);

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

  const closeAddTodoModal = useCallback(() => {
    setAddTodoModalOpened(false);
  }, []);

  const openAddTodoModal = useCallback(() => {
    setAddTodoModalOpened(true);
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
        <List disablePadding>
          {todos.length === 0 ? (
            <Stack spacing={3} alignItems="center" justifyContent="center">
              <Checklist sx={{ fontSize: "30px" }} />
              <Typography align="center">
                No todos to display.
              </Typography>
              <Button startIcon={<AddCircle />} variant="outlined" size="small" onClick={openAddTodoModal}>
                Add
              </Button>
            </Stack>
          ) : todos.map(todo => (
            <ListItem key={todo.identifier} disablePadding disableGutters>
              <ListItemButton onClick={onTodoClicked(todo.identifier)} disabled={loading}>
                <Checkbox checked={todo.done} tabIndex={-1} />
                <ListItemText primary={todo.title} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Stack>
      <SpeedDial ariaLabel="Actions" icon={<SpeedDialIcon />} sx={{ position: "absolute", right: "30px", bottom: "30px" }}>
        <SpeedDialAction icon={<Edit />} slotProps={{ tooltip: { title: "Add" } }} onClick={openAddTodoModal} />
        <SpeedDialAction icon={<DeleteForever />} slotProps={{ tooltip: { title: "Empty" } }} onClick={onClearTodoButtonClicked} />
      </SpeedDial>
      <Modal open={addTodoModalOpened} onClose={closeAddTodoModal}>
        <Paper sx={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}>
          <Stack spacing={3} padding={3}>
            <Typography align="center" variant="h6">
              New Todo
            </Typography>
            <Stack spacing={3} component="form" direction="column" onSubmit={addTodo} justifyContent="center" alignItems="center">
              <TextField label="Title" value={title} onChange={onTitleChange} size="small" error={!!titleError} helperText={titleError ?? "Should not be empty"} disabled={loading} />
              <Button type="submit" size="small" variant="contained" disabled={loading} startIcon={<AddCircle />} loading={loading}>
                Add
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Modal>
      <Backdrop open={addTodoModalOpened} />
    </Container>
  );
}
