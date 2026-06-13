"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Task {
  id: number;
  title: string;
  priority: string;
  done: boolean;
}

interface TaskStore {
  tasks: Task[];
  activeFilter: string;

  addTask: (
    title: string,
    priority: string
  ) => void;

  toggleDone: (id: number) => void;

  setFilter: (
    filter: string
  ) => void;
}

export const useTaskStore =
  create<TaskStore>()(
    persist(
      (set) => ({
        tasks: [],
        activeFilter: "All",

        addTask: (
          title,
          priority
        ) =>
          set((state) => ({
            tasks: [
              ...state.tasks,
              {
                id: Date.now(),
                title,
                priority,
                done: false,
              },
            ],
          })),

        toggleDone: (id) =>
          set((state) => ({
            tasks: state.tasks.map(
              (task) =>
                task.id === id
                  ? {
                      ...task,
                      done: !task.done,
                    }
                  : task
            ),
          })),

        setFilter: (filter) =>
          set({
            activeFilter: filter,
          }),
      }),
      {
        name: "task-storage",
      }
    )
  );