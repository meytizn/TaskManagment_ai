import type { Task } from "../types/task";

type TaskStatsProps = {
  tasks: Task[];
};

export function TaskStats({ tasks }: TaskStatsProps) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const remaining = total - completed;

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Total
        </p>
        <p className="mt-2 text-2xl font-semibold text-slate-900">{total}</p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Completed
        </p>
        <p className="mt-2 text-2xl font-semibold text-emerald-700">
          {completed}
        </p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Remaining
        </p>
        <p className="mt-2 text-2xl font-semibold text-slate-900">
          {remaining}
        </p>
      </div>
    </div>
  );
}
