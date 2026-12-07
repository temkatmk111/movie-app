"use client";
import React from "react";
import { SmallDisplay } from "./smallDisplay";
import { Search, SlidersHorizontal } from "lucide-react";

type SortMovie = React.ComponentProps<typeof SmallDisplay>["movies"] & {
  hall: string | number;
};

export const SortHalls = ({ movies }: { movies: SortMovie[] }) => {
  const [hall, setHall] = React.useState("All halls");
  const [searchTerm, setSearchTerm] = React.useState("");

  const halls = [
    "All halls",
    ...new Set(movies.map((movie) => `Hall ${movie.hall}`)),
  ];

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setHall(event.currentTarget.id);
  };

  const hallFilteredMovies =
    hall === "All halls"
      ? movies
      : movies.filter((movie) => `Hall ${movie.hall}` === hall);

  const handleSearch: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    setSearchTerm(event.target.value);
  };

  const normalizedSearchTerm = searchTerm.trim().toLowerCase();
  const filteredMovies = hallFilteredMovies.filter((movie) => {
    const title = typeof movie.title === "string" ? movie.title : "";
    return title.toLowerCase().includes(normalizedSearchTerm);
  });

  return (
    <div>
      <div className="flex flex-col items-start md:flex-row lg:flex-row lg:items-center md:items-center mb-8 md:mb-13.5 gap-10 lg:justify-between md:justify-between">
        <div className="flex items-center text-[30px] font-black gap-3">
          Now showing
          <span className="text-[#A1A1A1] text-[14px] mt-1 font-medium">
            {filteredMovies.length} movies
          </span>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 text-[#A1A1A1]" />
          <input
            type="search"
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Find your next movies..."
            aria-label="Search movies"
            className="h-11 w-full rounded-full flex pl-10 pr-3 items-center justify-center border border-[#525252] outline-gray-400"
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-8 w-full items-center">
        <SlidersHorizontal className="text-[#A1A1A1] w-5" />
        {halls.map((hallName) => (
          <button
            type="button"
            onClick={handleClick}
            id={hallName}
            key={hallName}
            aria-pressed={hall === hallName}
            className={`h-7 flex items-center justify-center border border-[#525252] rounded-full px-3 ${
              hall === hallName
                ? "bg-black text-white dark:bg-white dark:text-black"
                : "bg-white dark:bg-black dark:text-white"
            }`}
          >
            {hallName}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {filteredMovies.map((movie) => (
          <SmallDisplay movies={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
};
