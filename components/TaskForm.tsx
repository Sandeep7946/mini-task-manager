"use client";

import { useState } from "react";
import { useTaskStore } from "../store/taskStore";

export default function TaskForm() {
  const addTask = useTaskStore(
    (state) => state.addTask
  );

  const [title, setTitle] =
    useState("");

  const [priority, setPriority] =
    useState("Low");

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!title.trim()) return;

    addTask(title, priority);

    setTitle("");
    setPriority("Low");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-2 mb-4"
    >
      <input
        className="border p-2 flex-1"
        placeholder="Task Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <select
        className="border p-2"
        value={priority}
        onChange={(e) =>
          setPriority(e.target.value)
        }
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button
        className="bg-blue-600 text-white px-4"
      >
        Add
      </button>
    </form>
  );
}