import Navbar from "../components/Navbar";

function Completed({ tasks, setTasks }) {
  const completedTasks = tasks.filter((item) => item.completed);

  const clearCompleted = () => {
    const remainingTasks = tasks.filter((item) => !item.completed);

    setTasks(remainingTasks);
  };

  return (
    <div className="p-5">
      <Navbar title="Completed Tasks" showArrow={true} />
      <div
        className="
        flex
        justify-between
        items-center
        mb-5
      "
      >
        <h1 className="text-2xl font-bold">Completed Tasks</h1>

        <button
          onClick={clearCompleted}
          className="
            bg-red-500
            text-white
            px-4
            py-2
            rounded-lg
          "
        >
          Clear All
        </button>
      </div>

      <div className="space-y-4">
        {completedTasks.map((item) => (
          <div
            key={item.id}
            className="
              bg-green-100
              p-4
              rounded-xl
            "
          >
            <h2 className="font-bold">{item.title}</h2>

            <p>{item.task}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Completed;
