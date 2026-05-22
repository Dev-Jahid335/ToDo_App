import { Pencil, Check, Plus, CheckSquare } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home({ tasks, setTasks }) {
  const handleComplete = (id) => {
    const updatedTasks = tasks.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          completed: true,
        };
      }

      return item;
    });

    setTasks(updatedTasks);
  };

  const activeTasks = tasks.filter((item) => !item.completed);

  return (
    <div className="  p-5 space-y-4 bg-indigo-100 min-h-screen">
      <Navbar title="Today's Tasks" showDate={true} />

      <div className="flex gap-3">
        <Link
          to="/add"
          className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-xl"
        >
          <Plus size={14} />
          Add Task
        </Link>
        <Link
          to="/completed"
          className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-xl"
        >
          <CheckSquare size={14} />
          Completed
        </Link>
      </div>
      {activeTasks.map((item) => (
        <div
          key={item.id}
          className="
            bg-white
            p-4
            rounded-xl
            shadow
            flex
            justify-between
          "
        >
          <div>
            <h1 className="font-bold">{item.title}</h1>

            <p>{item.task}</p>
          </div>

          <div className="flex gap-4">
            <Link to={`/edit/${item.id}`}>
              <Pencil />
            </Link>

            <Check
              onClick={() => handleComplete(item.id)}
              className="
                text-green-500
                cursor-pointer
              "
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;
