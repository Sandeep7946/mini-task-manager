"use client";

import { useTaskStore } from "../store/taskStore";

export default function TaskItem({
  task,
}: any) {
  const toggleDone =
    useTaskStore(
      (state) =>
        state.toggleDone
    );

  return (
    <div className="border p-4 rounded flex justify-between">
      <div>
        <h3>{task.title}</h3>

        <p>
          Priority:
          {task.priority}
        </p>

        <p>
          Status:
          {task.done
            ? " Done"
            : " Pending"}
        </p>
      </div>

      <button
        onClick={() =>
          toggleDone(task.id)
        }
        className="bg-green-500 text-white px-3"
      >
        Toggle
      </button>
    </div>
  );
}