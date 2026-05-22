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
    <div className="p-5 space-y-5">
      <Navbar title="Edit Task" showArrow={true} />
      <input
        type="text"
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
        onClick={handleSave}
        className="
          bg-green-500
          text-white
          px-5
          py-3
          rounded-xl
        "
      >
        Save Changes
      </button>
      <div className=" bg-amber-200 w-32 h-32 p-6 ">
        <h1 className=" text-amber-800 font-bold">hi</h1>
      </div>
    </div>
  );
}

export default EditTask;
