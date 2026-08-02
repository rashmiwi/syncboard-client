export default function TaskCard({ title, assignee, due, done }) {
  return (
    // Dynamic styling: Adds 'done' class if task is completed
    <article className={done ? "task-card done" : "task-card"}>
      <h3>{title}</h3>
      {/* Added 'Assigned to' text before the assignee prop */}
      <p>Assigned to {assignee} - Due {due}</p>
    </article>
  );
}