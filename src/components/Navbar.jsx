import React from "react";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ title, showArrow, showDate }) => {
  const navigate = useNavigate();
  const today = new Date();
  const options = { month: "short", day: "numeric", year: "numeric" };
  const formattedDate = today.toLocaleDateString("en-US", options);

  return (
    <div className="w-full h-20 bg-indigo-400 px-5">
      <div className="flex items-center justify-between h-full">
        <div className="flex items-center gap-3">
          {showArrow ? (
            <ArrowLeft
              onClick={() => navigate(-1)}
              className="cursor-pointer w-5 h-5 sm:w-6 sm:h-6 shrink-0"
            />
          ) : null}

          <h1 className="text-base sm:text-lg md:text-xl font-bold truncate text-white">
            {title}
          </h1>
        </div>

        {showDate ? (
          <div className=" text-white shrink-0">
            <CalendarDays className="w-5 h-5 sm:w-6 sm:h-6" />
            <p className="text-sm sm:text-base whitespace-nowrap">
              {formattedDate}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Navbar;
