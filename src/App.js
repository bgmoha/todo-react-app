import { useState, useEffect } from "react";
import TaskForm from "./TaskForm";
import Filters from "./Filters";
import TaskList from "./TaskList";
import "./App.css";


function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

 
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) {
      setTasks(savedTasks);
    }
  }, []);

  
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    setTasks([
      ...tasks,
      { id: Date.now(), text: text, completed: false },
    ]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const remainingTasks = tasks.filter(
    (task) => !task.completed
  ).length;

  return (
    <div className="container">
      <h1>To-Do List</h1>

      <TaskForm addTask={addTask} />
      <Filters setFilter={setFilter} />
      <TaskList
        tasks={filteredTasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />

      <p>Tâches restantes : {remainingTasks}</p>
    </div>
  );
}

export default App;
