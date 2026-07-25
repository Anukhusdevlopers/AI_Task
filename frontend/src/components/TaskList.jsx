export default function TaskList({ tasks }) {
  return (
    <div>
      {tasks.map((task) => (
        <div key={task._id}>
          <h3>{task.title}</h3>
          <p>Status: {task.status}</p>
          <p>Result: {task.result}</p>
        </div>
      ))}
    </div>
  );
}