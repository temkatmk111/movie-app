import { useState } from "react";
export const Hour = ({
  movie,
  date,
  time,
  click,
}: {
  movie: Movie;
  date: number | null;
  time: number;
  click: (value: number) => void;
}) => {
  return (
    <button
      type="button"
      onClick={() => click(time === 0 ? 1 : 0)}
      disabled={date === null}
      className={`mb-13 flex h-12 w-18 items-center justify-center rounded-[10px] border text-[14px] disabled:opacity-50 ${
        time > 0
          ? "bg-black text-white dark:bg-white dark:text-black"
          : "bg-white dark:bg-black dark:text-white"
      }`}
    >
      {movie.time}
    </button>
  );
};
