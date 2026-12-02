import React from "react";
import { Clock, Star } from "lucide-react";
import { GENRES } from "@/libs/tmdb";
type SmallDisplayProps = {
  movies: Movie[];
};

export const SmallDisplay = ({ movies }: SmallDisplayProps) => {
  const backdropUrl = movies[0]?.poster_path
    ? `https://image.tmdb.org/t/p/w500${movies[0].poster_path}`
    : undefined;
  return (
    <div className="w-full rounded-2xl  border border-[#525252]  ">
      <div
        className="flex relative h-85 w-full bg-cover  bg-center p-16 rounded-t-xl "
        style={{
          backgroundImage: backdropUrl ? `url("${backdropUrl}")` : undefined,
        }}
      >
        <div className=" flex absolute h-5 w-15 left-2 top-2 bg-[#00000099] border border-[#FFFFFF33]  rounded-[10px] text-white justify-center items-center ">Hall {movies[0].hall}</div>
        <div  className=" flex absolute h-6  left-2 bottom-2 bg-[#00000099] border border-[#FFFFFF33]  rounded-[10px] text-white justify-center items-center ">
          <span>
            <Star className=" text-white h-4 flex" />
          </span>
          {movies[0].vote_average.toFixed(1)}{" "}
          <span className="mx-1 text-black">|</span>
        </div>
      </div>
      <div className="p-3">
        <div className="text-[16px]"> {movies[0].title}</div>
        <div className="text-[#D4D4D8] text-[11px]">
          {movies[0].genre_ids.map((id) => GENRES[id]).join(" • ")}
        </div>
       
        <div className="text-[11px] flex items-center gap-1">
          <Clock className="w-3" />
          Daily • {movies[0].time}
        </div>
      </div>
    </div>
  );
};
