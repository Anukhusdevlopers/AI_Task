import { useEffect, useState } from "react";
import { getTasks } from "./api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

export default function App() {
  const [tasks, setTasks] = useState([]);

  const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNjM1NjRkZTlkNDVhNmIzMzYxZmNhOSIsImlhdCI6MTc4NDg5NzUyNywiZXhwIjoxNzg1NTAyMzI3fQ.xFcLuE8BKjKXh-dLcUTcEFrAuRbUnYRND59zCJgN7KM"; 

  const fetchTasks = async () => {
    const data = await getTasks(token);
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();

    const interval = setInterval(fetchTasks, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h1>Task Queue App 🚀</h1>

      <TaskForm token={token} refresh={fetchTasks} />

      <TaskList tasks={tasks} />
    </div>
  );
}