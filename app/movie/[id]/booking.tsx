"use client";



import { useState } from "react";
import { Seat } from "./seat";
import { Hour } from "./hour";
import { Disable } from "./disable";
import { Time } from "./time";

export const Booking = ({ movie }: { movie: Movie }) => {
  const [time, setTime] = useState(0);
  const [seat, setSeat] = useState(0);
  const handleClick = () => {
   setTime(1)
  };
    const handleClick2= () => {
   setTime(2)
  };
  return (
    <div className="mx-auto w-full p-5 px-4 md:w-full md:px-8 lg:w-7xl lg:px-20">
      <div className="flex  flex-col">
        <div className="flex flex-row gap-1 mb-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1717171A]">
            01
          </div>
          <div className="text-[20px] font-semibold">Pick your moment</div>
        </div>

        <Time  click={handleClick} />

        <Hour time={time} movie={movie}  click={handleClick2} />
      </div>

      <div className="w-200">
        <div className="mb-7 flex w-full flex-row items-center gap-1">
          <div className="flex w-full flex-row items-center justify-between">
            <div className="flex items-center gap-1">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1717171A]">
                02
              </div>
              <div className="text-[20px] font-semibold">
                Find your favorite seat
              </div>
            </div>
            <div className="flex text-[#A1A1A1] text-[12px]">
              Hall {movie.hall}
            </div>
          </div>
        </div>
        {time === 2 ? <Seat movie={movie} time={time} /> : <Disable />}
      </div>
    </div>
  );
};
