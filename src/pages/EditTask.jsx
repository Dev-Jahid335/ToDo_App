import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

function EditTask({ tasks, setTasks }) {
  const { id } = useParams();

  const navigate = useNavigate();

  const singleTask = tasks.find((item) => item.id == id);

  useEffect(() => {
    if (!singleTask) {
      navigate("/");
    }
  }, [singleTask, navigate]);

  const [title, setTitle] = useState(singleTask?.title ?? "");

  const [task, setTask] = useState(singleTask?.task ?? "");

  const handleSave = () => {
    const updatedTasks = tasks.map((item) => {
      if (item.id == id) {
        return {
          ...item,
          title,
          task,
        };
      }

      return item;
    });

    setTasks(updatedTasks);

    navigate("/");
  };

  return (
    <div className="flex flex-col h-screen">
      <Navbar title="Edit Task" showArrow={true} />

      <div className="px-4">
        <input
          type="text"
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

      <div className="flex justify-center px-4 gap-4">
        <button
          onClick={handleSave}
          className="
            w-full 
      bg-[#9395D3]
      text-white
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
          Save Changes
        </button>

        <button
          onClick={() => navigate(-1)}
          className="
          w-full
      bg-[#9395D3]
      text-white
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
          Cancel
        </button>
      </div>
    </div>
  );
}

export default EditTask;
