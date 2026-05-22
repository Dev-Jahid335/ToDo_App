import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AddTask from "./pages/AddTask";
import EditTask from "./pages/EditTask";
import Completed from "./pages/Completed";

const App = () => {
  const [tasks, setTasks] = useState(() => {
    if (typeof window === "undefined") return [];
    const storedTasks = localStorage.getItem("tasks");
    return storedTasks
      ? JSON.parse(storedTasks).map((task) => ({
          ...task,
          completed: task.completed ?? task.compiled ?? false,
        }))
      : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home tasks={tasks} setTasks={setTasks} />} />

        <Route
          path="/add"
          element={<AddTask tasks={tasks} setTasks={setTasks} />}
        />

        <Route
          path="/edit/:id"
          element={<EditTask tasks={tasks} setTasks={setTasks} />}
        />

        <Route
          path="/completed"
          element={<Completed tasks={tasks} setTasks={setTasks} />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
