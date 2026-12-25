import type { TaskFilter } from "../types/task";

type TaskFiltersProps = {
  selected: TaskFilter;
  onChange: (filter: TaskFilter) => void;
};

const filters: { value: TaskFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

export function TaskFilters({ selected, onChange }: TaskFiltersProps) {
  return (
    <div>
      {filters.map((filter) => (
        <button
          key={filter.value}
          type="button"
          aria-pressed={selected === filter.value}
          onClick={() => onChange(filter.value)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
