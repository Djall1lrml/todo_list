import "./App.css";
import TodoList from "./TodoList";
import { createTheme, ThemeProvider } from "@mui/material";
import { todocontext } from "./context/todoscontext";
import { v4 as myid } from "uuid";
import { useState } from "react";
const theme = createTheme({ typography: { fontFamily: "Redx" } });
const todosl = [
  { id: myid(), title: "jeff", details: "jofry", isCompleted: false },
  { id: myid(), title: "lolyy", details: "kidsjoy", isCompleted: false },
  { id: myid(), title: "mhmd", details: "mhmud", isCompleted: false },
];
function App() {
  const [todols, setTodols] = useState(todosl);
  return (
    <ThemeProvider theme={theme}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          backgroundColor: "#191b1f",
          direction: "rtl",
        }}
      >
        <todocontext.Provider value={{ todols, setTodols }}>
          <TodoList />
        </todocontext.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;
