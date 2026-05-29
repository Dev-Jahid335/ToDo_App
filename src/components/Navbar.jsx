import React from "react";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ title, showArrow, showDate, showCalendar }) => {
  const navigate = useNavigate();
  const today = new Date();
  const options = { month: "short", day: "numeric", year: "numeric" };
  const formattedDate = today.toLocaleDateString("en-US", options);

  return (
    <nav className="sticky top-0 left-0 w-full mx-auto px-2 md:px-4 h-20 text-xl bg-[#9395D3] ">
      <div className="flex items-center justify-between h-full">
        <div className="flex items-center gap-6">
          {showArrow ? (
            <ArrowLeft
              onClick={() => navigate(-1)}
              className="cursor-pointer w-5 h-5 shrink-0 text-white"
            />
          ) : null}

          <h1 className="flex items-center gap-2 text-base sm:text-lg md:text-xl font-bold truncate text-white">
            {showCalendar ? (
              <CalendarDays className="w-5 h-5 sm:w-6 sm:h-6" />
            ) : null}
            {title}
          </h1>
        </div>

        {showDate ? (
          <div className=" text-white shrink-0">
            <p className="text-sm sm:text-base whitespace-nowrap">
              {formattedDate}
            </p>
          </div>
        ) : null}
      </div>
    </nav>
  );
};

export default Navbar;
