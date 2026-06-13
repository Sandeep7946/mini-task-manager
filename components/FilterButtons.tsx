"use client";

import { useTaskStore } from "../store/taskStore";

export default function FilterButtons() {
  const activeFilter =
    useTaskStore(
      (state) =>
        state.activeFilter
    );

  const setFilter =
    useTaskStore(
      (state) =>
        state.setFilter
    );

  return (
    <div className="flex gap-2 mb-4">
      {[
        "All",
        "Pending",
        "Done",
      ].map((filter) => (
        <button
          key={filter}
          onClick={() =>
            setFilter(filter)
          }
          className={`px-4 py-2 rounded ${
            activeFilter === filter
              ? "bg-blue-600 text-white"
              : "bg-gray-300"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}