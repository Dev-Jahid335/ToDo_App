import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";

function Completed({ tasks, setTasks }) {
  const completedTasks = tasks.filter((item) => item.completed);

  const clearCompleted = () => {
    const remainingTasks = tasks.filter((item) => !item.completed);

    setTasks(remainingTasks);
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  const handleReopen = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id ? { ...item, completed: false } : item
      )
    );
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Navbar title="Completed Tasks" showArrow={true} />

      <div className="flex justify-end px-6 py-4 bg-white sticky top-0 z-10">
        <button
          onClick={clearCompleted}
          className="
          bg-[#9395D3]
          text-white
          px-5
          py-3
          rounded-xl
          shadow-md
          font-medium
          transition-all
          duration-300
          hover:bg-[#7a7cbb]
          hover:shadow-lg
          active:scale-95
          focus:outline-none
          focus:ring-4
          focus:ring-[#9395D3]/50
        "
        >
          Clear All
        </button>
      </div>

      <div className="flex-1 space-y-4 p-4 overflow-y-auto">
        {completedTasks.length === 0 ? (
          <p className="text-center text-gray-600 mt-10">
            No completed tasks yet
          </p>
        ) : (
          completedTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={handleDelete}
              onComplete={handleReopen}
              showIcons={false}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Completed;
