import { useState } from "react";
export const Hour = ({
  movie,
  time,
  click,
}: {
  movie: Movie;
  time: number;
  click: () => void;
}) => {
  const [selected, setSelected] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        setSelected((current) => !current);
        click();
      }}
      disabled={time < 1}
      className={`flex h-12 w-18 mb-13 disabled:opacity-50 items-center justify-center rounded-[10px] border text-[14px] ${
        selected
          ? "bg-black text-white dark:bg-white dark:text-black"
          : "bg-white dark:bg-black dark:text-white"
      }`}
    >
      {movie?.time}
    </button>
  );
};
