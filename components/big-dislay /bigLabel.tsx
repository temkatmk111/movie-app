import React from "react";
import { GENRES } from "@/libs/tmdb";
import {
  Armchair,
  MoveLeft,
  MoveRight,
  Search,
  Star,
  TextSearch,
} from "lucide-react";
import Link from "next/link";
type BigLabelPros = { movies: Movie[] };

export const BigLabel = ({ movies }: BigLabelPros) => {
  const backdropUrl = movies[0]?.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movies[0].backdrop_path}`
    : undefined;

  return (
    <div className=" lg:h-124 md:h-120 h-104  mt-7  relative p-6 md:12 lg:p-16 bg-black mb-11.5 rounded-xl  ">
      <div
        className="absolute inset-0 h-full w-full bg-cover bg-center bg-black opacity-20 rounded-xl"
        style={{
          backgroundImage: backdropUrl ? `url("${backdropUrl}")` : undefined,
        }}
      />
      <div className="flex z-10 relative items-center gap-1 text-[#F5F5F4] text-[12px] mb-6 ">
        <span className="border h-0 border-[#FFFFFF] w-8"></span> FEATURED
        SCREENING
      </div>
      <div className="text-[#FFFFFF] relative z-10 max-w-120  text-2xl md:text-5xl lg:text-5xl   font-black">
        {movies[0].title}
      </div>
      <div className="flex flex-row relative z-10 my-5">
        <div className="flex text-white items-center gap-1 ">
          <span>
            <Star className=" text-white h-4" />
          </span>
          {movies[0].vote_average.toFixed(1)}{" "}
          <span className="mx-1 text-[#D4D4D8]">|</span>
        </div>
        <div className="text-[#D4D4D8]">
          {movies[0].genre_ids.map((id) => GENRES[id]).join(" • ")}
        </div>
      </div>
      <div className="text-[#D4D4D8] relative z-10 text-[14px] max-w-120  mb-6">
        {movies[0].overview}
      </div>
      <div className="flex relative z-10 gap-3  items-center">
        <Link
          href={`/movie/${movies[0].id}`}
          className="flex h-12 w-43 gap-1 rounded-[10px] bg-[#82181A] items-center justify-center  text-white text-[14px] "
          type="button"
        >
          <Armchair className="w-4 " />
          Get tickets
          <MoveRight className="w-4 " />
        </Link>
        
        <button
          className="flex h-12 w-43 gap-1 rounded-[10px] bg-black items-center justify-center  text-white  "
          type="button"
        >
          <TextSearch className="w-4 " /> Browse lineup
        </button>
      </div>
    </div>
  );
};
