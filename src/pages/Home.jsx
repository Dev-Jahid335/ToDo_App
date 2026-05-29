import { Plus, Check } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";

function Home({ tasks, setTasks }) {
  const handleComplete = (id) => {
    const updated = tasks.map((item) =>
      item.id === id ? { ...item, completed: true } : item
    );
    setTasks(updated);
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  const activeTasks = tasks.filter((item) => !item.completed);

  return (
    <div className="flex flex-col h-screen">
      {/* Navbar */}
      <div>
        <Navbar title="Today's Tasks" showDate={true} showCalendar={true} />
      </div>

      {/* Task List */}
      <div className=" flex-1 bg-[#B3B7EE] space-y-4 p-2 overflow-y-auto">
        {activeTasks.length === 0 ? (
          <p className="text-center text-gray-600 mt-10">No tasks available</p>
        ) : (
          activeTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={handleDelete}
              onComplete={handleComplete}
            />
          ))
        )}
      </div>

      {/* Bottom Nav */}
      <div className="sticky bottom-0 left-0 right-0 flex justify-around p-2 bg-white text-[#9395D3]">
        <Link to="/add" className="flex flex-col items-center">
          <Plus
            size={32}
            className="transition-all duration-300 hover:-translate-y-1"
          />
          <p className="text-sm">Add Task</p>
        </Link>

        <Link to="/completed" className="flex flex-col items-center">
          <Check
            size={32}
            className="transition-all duration-300 hover:-translate-y-1 "
          />
          <p className="text-sm">Completed</p>
        </Link>
      </div>
    </div>
  );
}

export default Home;
