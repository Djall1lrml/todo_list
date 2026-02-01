import { Container, Divider, ToggleButton } from "@mui/material";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Box from "@mui/material/Box";
import Todo from "./Todos";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import { useState, useContext, useEffect, useMemo, useReducer } from "react";
import { todocontext } from "./context/todoscontext";
import { v4 as myid } from "uuid";
import todoreducer from "../src/reducers/todoreducer";
import Snackbar from "@mui/material/Snackbar";
export default function TodoList() {
  const { todos2, setTodols } = useContext(todocontext);
  const [todols, dispatch] = useReducer(todoreducer, { todos2 });
  function handlcheckclick(todoid) {}
  const [titleInput, setTitleInput] = useState("");
  const [typeButton, setTypeButton] = useState("all");
  useEffect(() => {
    console.log("hello buddies");
    const storagetodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodols(storagetodos);
  }, []);
  function addhandler() {
    dispatch({ type: "added", payload: { newTitle: titleInput } });
    setTitleInput("");
  }
  const completedtodos = useMemo(() => {
    return todols.filter((t) => {
      return t.isCompleted;
    });
  }, [todols]);
  const notcompletedtodos = useMemo(() => {
    return todols.filter((t) => {
      return !t.isCompleted;
    });
  }, [todols]);
  let todosrendered = todols;
  if (typeButton == "done") {
    todosrendered = completedtodos;
  } else if (typeButton == "un_done") {
    todosrendered = notcompletedtodos;
  } else {
    todosrendered = todols;
  }
  const todosll = todosrendered.map((todo) => {
    return <Todo key={todo.id} tt={todo} />;
  });

  function changeTypebtn(e) {
    setTypeButton(e.target.value);
  }
  return (
    <>
      <Container maxWidth="sm">
        <Card style={{ maxHeight: "80vh", overflow: "scroll" }}>
          <CardContent>
            <Typography variant="h3" align="center">
              مهامي
            </Typography>
            <Divider />
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginTop: "20px",
              }}
            >
              <ToggleButtonGroup
                variant="outlined"
                aria-label="Basic button group"
                align="center"
                value={typeButton}
                onChange={changeTypebtn}
                exclusive
              >
                <ToggleButton value="all">الكل</ToggleButton>
                <ToggleButton value="done">منجز</ToggleButton>
                <ToggleButton value="un_done">غير منجز</ToggleButton>
              </ToggleButtonGroup>
            </Box>
            {todosll}
            {/*adding */}
            <Grid container spacing={1} style={{ marginTop: "10px" }}>
              <Grid size={8}>
                <TextField
                  id="outlined-basic"
                  label="title"
                  variant="outlined"
                  style={{ width: "100%" }}
                  value={titleInput}
                  onChange={(event) => {
                    setTitleInput(event.target.value);
                  }}
                />
              </Grid>
              <Grid size={4}>
                <Button
                  variant="contained"
                  style={{ width: "100%", height: "100%" }}
                  onClick={() => {
                    addhandler();
                  }}
                >
                  Add
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
