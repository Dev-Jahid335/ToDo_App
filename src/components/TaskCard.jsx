import { useEffect, useRef, useState } from "react";
import { Pencil, Trash2, CheckSquare } from "lucide-react";
import { Link } from "react-router-dom";

function TaskCard({ task, onDelete, onComplete, showIcons = true }) {
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);
  const contentRef = useRef(null);

  const updateOverflow = () => {
    if (!contentRef.current) return;
    setOverflowing(
      contentRef.current.scrollHeight > contentRef.current.clientHeight
    );
  };

  useEffect(() => {
    updateOverflow();
    window.addEventListener("resize", updateOverflow);
    return () => window.removeEventListener("resize", updateOverflow);
  }, [task.task]);

  return (
    <div className="bg-white p-4 rounded-xl shadow flex justify-between gap-3">
      {/* LEFT SIDE */}
      <div className="flex-1 min-w-0">
        {/* TITLE */}
        <h1 className="font-bold text-[#9395D3] truncate">{task.title}</h1>

        {/* DESCRIPTION BOX */}
        <div className="relative">
          <div
            ref={contentRef}
            className={`transition-all duration-300 ${
              expanded ? "max-h-72 overflow-y-auto" : "max-h-14 overflow-hidden"
            }`}
          >
            <p className="text-gray-700 break-words whitespace-pre-wrap">
              {task.task}
            </p>
          </div>

          {/* FADE EFFECT */}
          {!expanded && overflowing && (
            <div className="absolute bottom-0 left-0 w-full h-6 bg-gradient-to-t from-white to-transparent"></div>
          )}
        </div>

        {/* SEE MORE BUTTON */}
        {overflowing && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-blue-500 text-sm mt-1 hover:text-blue-700 transition"
          >
            {expanded ? "See Less" : "See More"}
          </button>
        )}
      </div>

      {showIcons && (
        <div className="flex items-center gap-4 text-[#9395D3] shrink-0">
          <Link to={`/edit/${task.id}`}>
            <Pencil
              size={20}
              className="cursor-pointer transition-all duration-300 hover:-translate-y-1"
            />
          </Link>

          <Trash2
            size={20}
            onClick={() => onDelete(task.id)}
            className="cursor-pointer transition-all duration-300 hover:-translate-y-1"
          />

          <CheckSquare
            size={20}
            onClick={() => onComplete(task.id)}
            className="cursor-pointer transition-all duration-300 hover:-translate-y-1"
          />
        </div>
      )}
    </div>
  );
}

export default TaskCard;
