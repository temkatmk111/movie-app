import { HALLS } from "@/components/constants/halls";
import { Armchair } from "lucide-react";
export const Seat = ({
  movie,
  time,
}: {
  movie: { hall: string };
  time: number;
}) => {
  const hall = HALLS[movie.hall as keyof typeof HALLS];

  return (
    <div className="flex flex-row gap-5">
      <div className="w-153 flex-col rounded-[18px] border p-10">
      <div className="flex justify-center w-full border"></div>
      <div className="flex justify-center text-[14px] mb-10 font-semibold">
        Screen this way
      </div>
      {Array.from({ length: hall.rows }, (_, rowIndex) => {
        const rowLabel = String.fromCharCode(65 + rowIndex);

        return (
          <div
            key={`row-${rowIndex}`}
            hidden={time < 2}
            className="flex items-center gap-5 text-[10px] text-[#737373]"
          >
            <span className="inline-block w-3 text-center">{rowLabel}</span>
            {Array.from({ length: hall.columns }, (_, colIndex) => {
              const isVip = (hall.vipRows as readonly string[]).includes(
                rowLabel,
              );
              if (isVip) {
                return (
                  <button
                    type="button"
                    id={rowLabel + (colIndex + 1)}
                    key={rowLabel + (colIndex + 1)}
                    className="mb-2 h-8 w-8 rounded-t-[10px] rounded-b-sm border-b-[3px] border-[#E17100] bg-[#FFD70033] text-black dark:text-white"
                  >
                    {colIndex + 1}
                  </button>
                );
              }

              const seatId = rowLabel + (colIndex + 1);
              const isRemoved = (hall.removed as readonly string[]).includes(
                seatId,
              );

              if (isRemoved) {
                return (
                  <span
                    key={`removed-${seatId}`}
                    aria-hidden="true"
                    className="mb-2 h-8 w-8"
                  />
                );
              }

              return (
                <button
                  type="button"
                  id={seatId}
                  key={seatId}
                  className="mb-2 h-8 w-8 rounded-t-[10px] rounded-b-sm border-b-[3px] border-[#71717B] bg-[#71717B33] text-black dark:text-white"
                >
                  {colIndex + 1}
                </button>
              );
            })}
          </div>
        );
      })}
    </div>
    <div className="w-75 h-84 rounded-[18px] p-6 border ">
        <div><Armchair/> Your selection</div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
    </div>
    </div>
  );
};
