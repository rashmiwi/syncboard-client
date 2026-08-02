import TaskCard from "./components/TaskCard";
import TaskList from "./components/TaskList";

export default function App() {
  // Array of task objects to pass to TaskList
  const tasksData = [
    { id: 1, title: "Design login page", assignee: "Nimali", due: "Friday", done: false },
    { id: 2, title: "Fix authentication bug", assignee: "Kasun", due: "Tomorrow", done: true },
    { id: 3, title: "Setup database schema", assignee: "Kamal", due: "Next Week", done: false }
  ];

  return (
    <main>
      <h1>Synboard</h1>

      {/* Previously added single TaskCards */}
      <TaskCard 
        title="Design login" 
        assignee="Nimali" 
        due="Friday" 
        done={false} 
      />

      <TaskCard 
        title="Fix bug" 
        assignee="Kasun" 
        due="Tomorrow" 
        done={true} 
      />

      {/* Newly added TaskList component rendered dynamically from array */}
      <TaskList tasks={tasksData} />
    </main>
  );
}