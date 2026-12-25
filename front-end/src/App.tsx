import { useState } from "react";
import "./App.css";
import { TaskFilters } from "./components/TaskFilters";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import { TaskStats } from "./components/TaskStats";
import { useTasks } from "./hooks/useTasks";
import type { TaskFilter } from "./types/task";

function App() {
  const { tasks, addTask, editTask, deleteTask, toggleTask } = useTasks();
  const [filter, setFilter] = useState<TaskFilter>("all");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <main>
      <h1>Task Manager</h1>
      <TaskForm onAdd={addTask} />
      <TaskStats tasks={tasks} />
      <TaskFilters selected={filter} onChange={setFilter} />
      <TaskList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </main>
  );
}

export default App;
