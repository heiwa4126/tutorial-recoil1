import React from "react";
import { useRecoilState } from "recoil";
import { todoListFilterState } from "../recoil_state";

function TodoListFilters() {
  const [filter, setFilter] = useRecoilState(todoListFilterState);

  const updateFilter = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.currentTarget.value;
    if (value === "Show All" || value === "Show Completed" || value === "Show Uncompleted") {
      setFilter(value);
      return;
    }

    throw new Error(`Unknown todo list filter: ${value}`);
  };

  return (
    <>
      Filter:
      <select value={filter} onChange={updateFilter}>
        <option value="Show All">All</option>
        <option value="Show Completed">Completed</option>
        <option value="Show Uncompleted">Uncompleted</option>
      </select>
      <p />
    </>
  );
}

export default TodoListFilters;
