import { HALLS } from "@/components/constants/halls";
import { PopoverContent } from "@/components/ui/popover";
import { Popover, PopoverTrigger } from "@/components/ui/popover";
import { useRouter } from "next/navigation";
import { addDays, format } from "date-fns";
import { Armchair, MoveRight, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import { registerSchema, type registerValue } from "./schema/register.schema";
import { Name } from "./input/name";
import { PhoneNumber } from "./input/number";

export const Pay = ({
  form,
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
  form: UseFormReturn<registerValue>;
  toggleSeat: (seatId: string) => void;
}) => {
  const { push } = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    setToday(new Date());
  }, []);

  const bookingDate =
    date === null || today === null
      ? null
      : format(addDays(today, date), "yyyy-MM-dd");

  const selectedDate =
    date === null || today === null
      ? null
      : format(addDays(today, date), "eee, LLL d");

  const hall = HALLS[movie.hall as keyof typeof HALLS];

  const standardCount = seat.filter((seatId) => {
    const row = seatId.charAt(0);
    return !hall.vipRows.includes(row);
  }).length;

  const vipCount = seat.length - standardCount;
  const total = standardCount * 20_000 + vipCount * 40_000;

  const handleBooking = form.handleSubmit(
    async (values) => {
      setIsSubmitting(true);
      setBookingError("");

      try {
        const response = await fetch("/api/takenSeat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            movieId: movie.id,
            date,
            time,
            seats: seat,
          }),
        });

        const result = await response.json();

        if (!response.ok) {
          setBookingError(
            result.conflicts?.length
              ? `Seats already taken: ${result.conflicts.join(", ")}`
              : (result.error ?? "Could not reserve these seats"),
          );
          return;
        }

        const ticketId = crypto.randomUUID();
        const booking = isSubData(values, ticketId);

        const ticketResponse = await fetch("/api/ticket", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(booking),
        });

        const ticketResult = await ticketResponse.json();

        if (!ticketResponse.ok) {
          setBookingError(ticketResult.error ?? "Could not create the ticket");
          return;
        }

        push(`/ticket/${ticketId}`);
      } catch (error) {
        console.error(error);
        setBookingError("Could not reserve these seats. Try again.");
      } finally {
        setIsSubmitting(false);
      }
    },
    (errors) => console.log("Booking validation errors:", errors),
  );

  const isSubData = (values: registerValue, ticketId: string) => {
    return {
      ...values,
      seat,
      date: bookingDate,
      time: movie.time,
      movieId: movie.id,
      Title: movie.title,
      movieImage: movie.poster_path,
      movieHall: movie.hall,
      total,
      ticketId,
    };
  };

  const watchedValues = form.watch();
  const isRegistrationValid = registerSchema.safeParse(watchedValues).success;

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
                className="rounded-md border px-2 py-1 text-sm"
              >
                {seatId} {isVip ? "₮40,000" : "₮20,000"}
              </button>
            );
          })}
        </div>
      )}
      <div className="w-full border border-[#A1A1A1]" />
      <div className="flex flex-row w-full border-t-0.5 h-15 border-t-[#A1A1A1] justify-between items-center">
        <div className="text-[14px] text-[#A1A1A1]">{seat.length} seats</div>
        <div className="font-bold text-[24px]">₮{total}</div>
      </div>

      <Popover>
        <PopoverTrigger
          render={
            <button
              type="button"
              disabled={seat.length === 0}
              className="w-full h-12 rounded-[10px] flex items-center justify-center border mb-5 disabled:opacity-50"
            >
              Continue <MoveRight />
            </button>
          }
        />
        <PopoverContent className="w-129 h-135 flex flex-col gap-2.5 p-5">
          <div>
            <div className="text-[27px]">You're almost there.</div>
            <div className="text-[16px] text-[#A1A1A1]">
              Add your details to reserve these seats. No payment is collected
              in this learning app
            </div>
            <div className="w-full rounded-[14px] p-3 flex flex-col gap-1 border border-[#525252]">
              <div className="text-[14px] font-semibold">{movie.title}</div>
              <div className="text-[12px] text-[#A1A1A1]">
                {selectedDate} • {movie.time} • Seats{" "}
                <span>{seat.join(",")}</span>
              </div>
              <div className="text-14 border-t pt-3.25 border-[#525252] flex flex-row justify-between mb-3.5">
                <span>{seat.length}</span> <span>{total}</span>
              </div>
            </div>
            <Name control={form.control} name="name" />
            <PhoneNumber control={form.control} name="phoneNumber" />

            {bookingError && (
              <div className="text-red-500 text-[12px]">{bookingError}</div>
            )}

            <button
              type="button"
              disabled={!isRegistrationValid || isSubmitting}
              onClick={handleBooking}
              className="text-[14px] w-full h-12 rounded-[10px] justify-center items-center bg-black dark:bg-white flex text-white dark:text-black gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShieldCheck className="w-4" />
              {isSubmitting ? "Reserving..." : `Confirm booking • ₮ ${total}`}
            </button>

            <div className="text-[#737373] text-[10px]">
              Keep your ticket link private. Your QR code is your entry pass.
            </div>
          </div>
        </PopoverContent>
      </Popover>

      <div className="text-[#A1A1A1] text-[10px]">
        Seats are reserved when you confirm your booking.
      </div>
    </div>
  );
};
