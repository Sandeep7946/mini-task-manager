"use client";

import { useTaskStore } from "../store/taskStore";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const tasks =
    useTaskStore(
      (state) => state.tasks
    );

  const activeFilter =
    useTaskStore(
      (state) =>
        state.activeFilter
    );

  const filteredTasks =
    tasks.filter((task) => {
      if (
        activeFilter ===
        "Pending"
      )
        return !task.done;

      if (
        activeFilter === "Done"
      )
        return task.done;

      return true;
    });

  return (
    <div className="space-y-3">
      {filteredTasks.map(
        (task) => (
          <TaskItem
            key={task.id}
            task={task}
          />
        )
      )}
    </div>
  );
}