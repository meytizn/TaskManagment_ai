import { useState } from "react";
import { Header } from "./components/Header";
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
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <Header />
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <TaskForm onAdd={addTask} />
          </section>

          <TaskStats tasks={tasks} />

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-lg font-semibold text-slate-900">Tasks</h2>
              <TaskFilters selected={filter} onChange={setFilter} />
            </div>
            <TaskList
              tasks={filteredTasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onEdit={editTask}
            />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
