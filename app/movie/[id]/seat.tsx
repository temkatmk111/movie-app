import { HALLS } from "@/components/constants/halls";
import { Armchair } from "lucide-react";
import { Disable } from "./disable";

export const Seat = ({
  movie,
  date,
  time,
  seat,
  onSeatChange,
}: {
  movie: { hall: string };
  date: number | null;
  time: number;
  seat: string[];
  onSeatChange: (seats: string[]) => void;
}) => {
  const hall = HALLS[movie.hall as keyof typeof HALLS];

  if (date === null || time === 0) {
    return <Disable />;
  }

  const toggleSeat = (seatId: string) => {
    if (seat.includes(seatId)) {
      onSeatChange(seat.filter((selectedId) => selectedId !== seatId));
      return;
    }

    if (seat.length < 8) {
      onSeatChange([...seat, seatId]);
    }
  };
  const totalSeat = hall.columns * hall.rows - hall.removed.length;
  return (
    <div>
      <div className="flex flex-row gap-5">
        <div className="w-153 flex-col rounded-[18px] border p-10  dark:bg-[#171717]  dark:border-[#171717]">
          <div className="mb-10 flex items-center justify-center rounded-3xl border border-transparent border-t-red-500 pt-2 text-[14px] font-semibold">
            Screen this way
          </div>

          {Array.from({ length: hall.rows }, (_, rowIndex) => {
            const rowLabel = String.fromCharCode(65 + rowIndex);
 const isVip = (hall.vipRows as readonly string[]).includes(
                    rowLabel,
                  );
            return (
              <div
                key={`row-${rowIndex}`}
                className="flex items-center gap-2 text-[10px] text-[#737373]"
              >
                <span className="inline-block w-3 text-center">{rowLabel}</span>

                {Array.from({ length: hall.columns }, (_, colIndex) => {
                  const seatId = rowLabel + (colIndex + 1);
                  const isRemoved = (
                    hall.removed as readonly string[]
                  ).includes(seatId);

                  if (isRemoved) {
                    return (
                      <span
                        key={`removed-${seatId}`}
                        aria-hidden="true"
                        className={`mb-2 h-8 w-8 }`}
                      />
                    );
                  }

                 
                  const isSelected = seat.includes(seatId);

                  return (
                    <button
                      type="button"
                      id={seatId}
                      key={seatId}
                      aria-pressed={isSelected}
                      onClick={() => toggleSeat(seatId)}
                      disabled={!isSelected && seat.length >= 8}
                      title={
                        !isSelected && seat.length >= 8
                          ? "Maximum 8 seats"
                          : undefined
                      }
                      className={`mb-2 h-8 w-8 rounded-t-[10px] rounded-b-sm border-b-[3px] text-black dark:text-white ${
                        isSelected
                          ? ""
                          : isVip
                            ? "border-[#E17100] bg-[#FFD70033]"
                            : "border-[#71717B] bg-[#71717B33]"
                      } ${[4,10].map((a)=>a).includes(colIndex+1) ? "mr-5":"" }`}
                    >
                      {isSelected ? "X" : colIndex + 1}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-4 flex flex-col items-center justify-center gap-5 ">
        <div className="mt-4 flex flex-row items-center justify-center text-[11px] text-[#737373] gap-5 ">
          <div className="h-3 w-3 rounded-[4px] bg-[#71717B4D]"></div>
          <div>Available</div>
          <div className="h-3 w-3 rounded-[4px] bg-[#171717]"></div>
          <div>Selected</div>
          <div className="h-3 w-3 rounded-[4px] bg-[#171717]"></div>
          <div>Taken</div>
          <div className="h-3 w-3 rounded-[4px] bg-[#FE9A0033] border border-[#E17100]"></div>
          <div>VIP • ₮ 40,000</div>
        </div>
        <div className="text-[#737373] text-[10px]">
          {totalSeat}  seats · Standard ₮ 20,000 · Select up to 8 · Use arrow keys to move
          between seats
 
        </div>
      </div>
    </div>
  );
};
