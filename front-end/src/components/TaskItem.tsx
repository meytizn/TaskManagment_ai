import { useState, type FormEvent } from "react";
import type { Task } from "../types/task";

type TaskItemProps = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
};

export function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = draft.trim();
    if (trimmed === "") {
      return;
    }
    onEdit(task.id, trimmed);
    setIsEditing(false);
  }

  function handleCancel() {
    setDraft(task.title);
    setIsEditing(false);
  }

  return (
    <li className="py-3 first:pt-0 last:pb-0">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <label className="flex min-w-0 flex-1 items-start gap-3">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            aria-label={`Toggle ${task.title}`}
            className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-slate-900 accent-slate-900 focus:ring-2 focus:ring-slate-900/20"
          />
          {!isEditing && (
            <span
              className={[
                "min-w-0 break-words pt-0.5 text-sm leading-6",
                task.completed
                  ? "text-slate-400 line-through"
                  : "text-slate-800",
              ].join(" ")}
            >
              {task.title}
            </span>
          )}
        </label>

        {isEditing ? (
          <form
            onSubmit={handleSave}
            className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center"
          >
            <label className="sr-only" htmlFor={`edit-${task.id}`}>
              Edit task title
            </label>
            <input
              id={`edit-${task.id}`}
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              aria-label="Edit task title"
              className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-900/10"
            />
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="inline-flex items-center rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20"
              >
                Save
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => {
                setDraft(task.title);
                setIsEditing(true);
              }}
              className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => onDelete(task.id)}
              className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/20"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </li>
  );
}
