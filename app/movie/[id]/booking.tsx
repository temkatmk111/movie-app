"use client";

import { useEffect, useState } from "react";
import { Hour } from "./hour";
import { Pay } from "./pay";
import { Seat } from "./seat";
import { Time } from "./time";
import { useBook } from "./hook/useBook";
import { useForm } from "react-hook-form";
import { registerSchema } from "./schema/register.schema";
import { registerDefault } from "./constant/registerDefault";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerValue } from "./schema/register.schema";

export const Booking = ({ movie }: { movie: Movie }) => {
  const { date, time, seat, handleDate, handleTime, handleSeat } = useBook();
  const [takenSeats, setTakenSeats] = useState<string[]>([]);
  const form = useForm<registerValue>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: registerDefault,
  });

  useEffect(() => {
    if (date === null || time === 0) {
      setTakenSeats([]);
      return;
    }

    const loadTakenSeats = async () => {
      const params = new URLSearchParams({
        movieId: String(movie.id),
        date: String(date),
        time: String(time),
      });

      const response = await fetch(`/api/takenSeat?${params.toString()}`);

      if (!response.ok) {
        console.error("Failed to load taken seats");
        return;
      }

      const data = await response.json();
      setTakenSeats(data.takenSeats ?? []);
    };

    loadTakenSeats();
  }, [movie.id, date, time]);

  useEffect(() => {
    if (takenSeats.length > 0) {
      handleSeat(seat.filter((seatId) => !takenSeats.includes(seatId)));
    }
  }, [takenSeats]);

  const toggleSeat = (seatId: string) => {
    if (takenSeats.includes(seatId)) return;

    if (seat.includes(seatId)) {
      handleSeat(seat.filter((selectedId) => selectedId !== seatId));
      return;
    }

    if (seat.length < 8) {
      handleSeat([...seat, seatId]);
    }
  };

  return (
    <div className="mx-auto lg:w-7xl w-full p-5 px-4 md:w-full md:px-8 lg:px-20">
      <div className="flex flex-col">
        <div className="mb-6 flex flex-row gap-1">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1717171A]">
            01
          </div>
          <div className="text-[20px] font-semibold">Pick your moment</div>
        </div>

        <Time selectedIndex={date} click={handleDate} />
        <Hour movie={movie} date={date} time={time} click={handleTime} />
      </div>

      <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:gap-5 md:flex-row md:gap-5">
        <Seat
          movie={movie}
          date={date}
          time={time}
          seat={seat}
          takenSeats={takenSeats}
          onSeatChange={handleSeat}
        />

        <Pay
          form={form}
          seat={seat}
          time={time}
          date={date}
          movie={movie}
          toggleSeat={toggleSeat}
        />
      </div>
    </div>
  );
};
