import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function AddTask({ tasks, setTasks }) {
  const [title, setTitle] = useState("");
  const [task, setTask] = useState("");

  const navigate = useNavigate();

  const handleAdd = () => {
    if (!title.trim() || !task.trim()) return;

    const newTask = {
      id: Date.now(),
      title,
      task,
      completed: false,
    };

    setTasks([...tasks, newTask]);

    navigate("/");
  };

  return (
    <div className="p-5 space-y-5">
      <Navbar title="Add Task" showArrow={true} />
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="
          w-full
          border-b
          py-3
          outline-none
        "
      />

      <textarea
        placeholder="Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className="
          w-full
          border-b
          py-3
          outline-none
          h-40
        "
      />

      <button
        onClick={handleAdd}
        className="
          bg-blue-500
          text-white
          px-5
          py-3
          rounded-xl
        "
      >
        Add Task
      </button>
    </div>
  );
}

export default AddTask;
