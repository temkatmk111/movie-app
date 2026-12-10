"use client";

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
  const { date, time, seat, handleDate, handleTime,   handleSeat } = useBook();
  const form = useForm<registerValue>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: registerDefault,
  });

  const toggleSeat = (seatId: string) => {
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


