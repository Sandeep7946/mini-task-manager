import TaskForm from "../components/TaskForm";
import FilterButtons from "../components/FilterButtons";
import TaskList from "../components/TaskList";

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-5">
        Mini Task Manager
      </h1>

      <TaskForm />

      <FilterButtons />

      <TaskList />
    </main>
  );
}