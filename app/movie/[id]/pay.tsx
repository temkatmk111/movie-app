import { HALLS } from "@/components/constants/halls";
import { PopoverContent, PopoverHeader } from "@/components/ui/popover";
import {
  Popover,
  PopoverTrigger,
  PopoverTitle,
  PopoverDescription,
} from "@/components/ui/popover";
import { Button } from "@base-ui/react/button";
import { addDays, format } from "date-fns";
import { Armchair, MoveRight, ShieldCheck } from "lucide-react";

export const Pay = ({
  seat,
  date,
  time,
  movie,
  toggleSeat,
}: {
  seat: string[];
  date: number | null;
  time: number;
  movie: Movie;
  toggleSeat: (seatId: string) => void;
}) => {
  const selectedDate =
    date === null ? null : format(addDays(new Date(), date), "eee, LLL d");

  const hall = HALLS[movie.hall as keyof typeof HALLS];

  const standardCount = seat.filter((seatId) => {
    const row = seatId.charAt(0);
    return !hall.vipRows.includes(row);
  }).length;

  const vipCount = seat.length - standardCount;
  const total = standardCount * 20_000 + vipCount * 40_000;

  return (
    <div className="h-fit w-75 rounded-[18px] border flex flex-col dark:bg-[#171717] dark:border-[#171717] p-6">
      <div className="flex mb-5.5 items-center gap-2">
        <Armchair className="h-5 w-5 text-red-500" />
        <span className="font-semibold">Your selection</span>
      </div>

      <div className="text-[#737373] mb-5 text-sm">
        {selectedDate ?? "Not selected"} •{" "}
        {time === 0 ? "Not selected" : movie.time} • {movie.hall} Hall
      </div>

      {seat.length === 0 ? (
        <p className="text-sm mb-5 text-[#A1A1A1]">
          Your perfect seats are waiting.
        </p>
      ) : (
        <div className="flex flex-wrap mb-5 gap-2">
          {seat.map((seatId) => {
            const row = seatId.charAt(0);
            const isVip = (hall.vipRows as readonly string[]).includes(row);

            return (
              <button
                type="button"
                key={seatId}
                onClick={() => toggleSeat(seatId)}
                className="rounded-md border  px-2 py-1 text-sm"
              >
                {seatId} {isVip ? "₮40,000" : "₮20,000"}
              </button>
            );
          })}
        </div>
      )}
      <div className="w-full border border-[#A1A1A1]"></div>
      <div className="flex flex-row w-full border-t-0.5 h-15 border-t-[#A1A1A1] justify-between items-center">
        <div className="text-[14px] text-[#A1A1A1]">{seat.length} seats</div>
        <div className=" font-bold text-[24px] ">₮{total}</div>
      </div>
      <Popover>
        <PopoverTrigger
          render={
            <button
              type="button"
              className="w-full h-12 rounded-[10px] flex items-center justify-center border mb-5 "
            >
              Continue <MoveRight />
            </button>
          }
        ></PopoverTrigger>
        <PopoverContent className="w-129 h-135 flex flex-col gap-2.5 p-5 ">
          <div >
            <div className="text-[27px]">You're almost there.</div>
            <div className="text-[16px] text-[#A1A1A1] ">
              Add your details to reserve these seats. No payment is collected
              in this learning app
            </div>
            <div className="w-full  rounded-[14px] p-3 flex flex-col gap-1 border border-[#525252] ">
              <div className="text-[14px] font-semibold">{movie.title}</div>
              <div className="text-[12px] text-[#A1A1A1]">{selectedDate} • {movie.time} • Seats <span > {seat.join( ",")}</span> </div>
              <div className="text-14 border-t pt-3.25 border-[#525252] flex flex-row justify-between"><span>{seat.length}</span> <span>{total}</span></div>
            </div>
            <button type="button" className=" text-[14px] w-full h-12 rounded-[10px] justify-center items-center bg-black dark:bg-white flex text-white dark:text-black  gap-2"><ShieldCheck className="w-4"/> Confirm booking • ₮ {total}</button>
            <div className="text-[#737373] text-[10px] ">Keep your ticket link private. Your QR code is your entry pass. </div>
          </div>
        </PopoverContent>
      </Popover>

      <div className="text-[#A1A1A1] text-[10px]">
        Seats are reserved when you confirm your booking.
      </div>
    </div>
  );
};
