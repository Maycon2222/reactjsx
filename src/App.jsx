import { useState } from "react";
import Tasks from "./components/tasks";

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Estudar React",
      description: "Ler a documentação oficial e fazer exercícios",
      completed: false,
    },
    {
      id: 2,
      title: "Fazer compras",
      description: "Comprar frutas, verduras e leite",
      completed: false,
    },
  ]);

  function onTaskCompleted(id) {
    const newtask = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTasks(newtask);
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px]">
        <h1 className="text-3xl text-slate-100 font-bold text-center">
          Gerenciador de Tarefas
        </h1>
        <Tasks tasks={tasks} onTaskCompleted={onTaskCompleted} />
      </div>
    </div>
  );
}

export default App;
