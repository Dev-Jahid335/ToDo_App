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
    <div className="flex flex-col h-screen">
      <div>
        <Navbar title="Add Task" showArrow={true} />
      </div>
      <div className="mx-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="
          
           w-full
      mt-6
      mb-4
      px-4 py-2
      border-b-2
      border-gray-400
    outline-none
    focus:border-[#9395D3]
    transition-all
    resize-none
    bg-transparent
    "
        />

        <textarea
          placeholder="Detail"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="
         w-full
      mt-6
      mb-4
      px-4
      border-b-2
      border-gray-400
    outline-none
    focus:border-[#9395D3]
    transition-all
    resize-none
    bg-transparent"
        />
      </div>

      <button
        onClick={handleAdd}
        className="
        
    bg-[#9395D3]
    text-white
    mx-4
    px-5
    py-3
    rounded-xl
    
    shadow-md
    transition-all
    duration-300
    ease-in-out

    hover:bg-[#7a7cbb]
    hover:shadow-xl
    hover:-translate-y-1

    active:scale-95
    active:translate-y-0

    focus:outline-none
    focus:ring-4
    focus:ring-[#9395D3]/50
    
  "
      >
        Add Task
      </button>
    </div>
  );
}

export default AddTask;
