"use client";
import { addDays, format } from "date-fns";
import { useState } from "react";

export const Time = ({ click }: { click: (index: number) => void }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, index) => addDays(today, index));
  return (
    <div className="flex gap-2 mb-7">
      {days.map((day, index) => (
        <button
          type="button"
          id={format(day, "LLL d")}
          key={day.toISOString()}
          onClick={() => {
            setSelectedIndex(index);
            click(index);
          }}

          className={`flex h-12 w-18 shrink-0 flex-col items-center justify-center rounded-[10px] border text-[12px] ${
              index === selectedIndex
                ? "bg-black text-white dark:bg-white dark:text-black"
                : "bg-white dark:bg-black dark:text-white"
            }`}
        >
          {index === 0
            ? "Today"
            : index === 1
              ? "Tomorrow"
              : format(day, "eee")}
          <span className="text-[14px] font-semibold">
            {format(day, "LLL d")}
          </span>
        </button>
      ))}
    </div>
  );
};
