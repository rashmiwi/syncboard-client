import TaskCard from "./TaskCard";

// Renders a list of TaskCard components by mapping over the tasks array
export default function TaskList({ tasks }) {
  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          title={task.title}
          assignee={task.assignee}
          due={task.due}
          done={task.done}
        />
      ))}
    </div>
  );
}