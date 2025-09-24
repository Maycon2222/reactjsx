import { ChevronRightIcon } from "lucide-react";

function Tasks(props) {
  return (
    <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
      {props.tasks.map((task) => (
        <li key={task.id} className="flex gap-2">
          <button
            onClick={() => props.onTaskCompleted(task.id)}
            className={`bg-slate-400 w-full text-left p-2 text-slate-50 rounded ${
              task.completed && "line-through"
            }`}
          >
            {task.title}
          </button>
          <button className="bg-slate-400 p-2 text-slate-50 rounded">
            <ChevronRightIcon />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
