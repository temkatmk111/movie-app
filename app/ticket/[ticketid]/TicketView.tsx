"use client";
import { ArrowDown, Tv } from "lucide-react";
import { format, parseISO } from "date-fns";
import { useParams, useSearchParams } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import * as htmlToImage from "html-to-image";
import { toPng } from "html-to-image";
import React, { useCallback, useRef } from "react";
interface TicketBooking {
  ticketId: string;
  name: string;
  phoneNumber: string;
  seat: string[];
  date: string | number;
  time: string | number;
  movieId: number;
  Title: string;
  movieHall: string;
  movieImage: string;
  total: number;
  status: string;
  createdAt?: string;
}

export function TicketView({
  ticket,
  error,
}: {
  ticket: TicketBooking | null;
  error?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  const download = async () => {
    if (!ticket || !ref.current) return;

    setDownloading(true);

    try {
      await document.fonts.ready;

      const dataUrl = await toPng(ref.current, {
        pixelRatio: 3,
        cacheBust: true,

      });

      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `box-office-ticket-${ticket.ticketId}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Could not download ticket:", error);
    } finally {
      setDownloading(false);
    }
  };
  const share = async () => {
    if (!ticket) return;
    const url = `${window.location.origin}/ticket/${ticket.ticketId}`;

    if (navigator.share) {
      try {
        await navigator.share({ title: `${ticket.Title} ticket`, url });
      } catch {
        return;
      }
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const params = useParams();
  const searchParams = useSearchParams();
  const qr = searchParams.get("qr");
  const isQr1 = qr === "1";

  const posterUrl = ticket?.movieImage
    ? `https://image.tmdb.org/t/p/w500${ticket.movieImage}?qr=1`
    : undefined;

  const formattedDate =
    ticket && typeof ticket.date === "string"
      ? format(parseISO(ticket.date), "EEE, MMM d, yyyy")
      : "Not selected";
  const Staffpin = "0111";
  const [validationError, setValidationError] = useState("");
  const [checkedIn, setCheckedIn] = useState(false);
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const Password = formData.get("password");
    if (Password === Staffpin) {
      setCheckedIn(true);
      setValidationError("");
    } else {
      setCheckedIn(false);
      setValidationError("Incorrect staff PIN");
    }
  };
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <div className="flex flex-col w-88">
        <div className="text-[20px] font-semibold">
          {isQr1 ? "Ticket check in" : "Booking confirmed"}
        </div>

        {error && <div className="mt-5 text-red-500">{error}</div>}

        {ticket && (
          <div
            id={`ticket-${ticket?.ticketId}`}
            ref={ref}
            className="mt-5 border bg-white dark:bg-black rounded-[18px] flex flex-col gap-3 w-full mb-5"
          >
            <div className="border rounded-t-[18px] h-9 dark:bg-white bg-black flex dark:text-[#171717] px-3 text-white text-[14px] items-center justify-between">
              <div className="flex items-center gap-1 font-semibold">
                <Tv className="w-3" />
                Box Office
              </div>
              <div>ADMIT {ticket.seat.length}</div>
            </div>

            <div className="p-5 flex flex-col gap-3">
              <div className="flex flex-row gap-3">
                {posterUrl && (
                  <img
                    src={posterUrl}
                    alt={ticket.Title}
                    className="h-30 w-20 rounded-lg object-cover"
                  />
                )}
                <div>
                  <div className="text-[24px] font-bold">{ticket.Title}</div>
                  <div className="text-sm text-[#A1A1A1]">{formattedDate}</div>
                </div>
              </div>
              <div className="flex flex-row gap-10 text-[12px] text-[#A1A1A1] ">
                <div className=" flex flex-col">
                  <div>Showtime</div>
                  <div className="font-semibold text-[18px] text-black dark:text-white ">
                    {ticket.time}
                  </div>
                </div>
                <div className=" flex flex-col">
                  <div>Hall</div>
                  <div className="font-semibold text-[18px] text-black dark:text-white ">
                    {ticket.movieHall}
                  </div>
                </div>
                <div className={`  flex flex-col gap-0.75  mb-3.5`}>
                  <div>Seat</div>
                  <div className=" flex w-33 flex-wrap  gap-2">
                    {ticket.seat.map((a) => (
                      <span
                        key={a}
                        className="border border-[#525252] px-1   text-black dark:text-white rounded-lg text-[14px]"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="w-88 -m-5 p-4 py-1 mb-1 dark:bg-[#26262680] bg-[#F5F5F580] ">
                <div className="text-[12px] text-[#A1A1A1]">Ticket holder</div>
                <div className="text-[16px] font-semibold">Samle Guest</div>
                <div className="text-[16px] font-semibold ">
                  {ticket.phoneNumber
                    .slice(0, 6)
                    .replace(/./g, "*")
                    .concat(ticket.phoneNumber.slice(6))}
                </div>
                <div className="text-[16px] font-semibold">
                  Total ₮ {ticket.total}
                </div>
                <div className="text-[12px] text-[#A1A1A1]">
                  SAMPLE_TICKET_PREVIEW1
                </div>
              </div>
              {isQr1 ? (
                ""
              ) : (
                <div className="flex flex-col justify-center items-center w-full">
                  <QRCodeSVG
                    className="flex justify-center items-center w-fit p-1 bg-white"
                    value={`${process.env.PROJECT_LINK || "http://localhost:3000"}/ticket/${ticket.ticketId}?qr=1/`}
                  />
                  <div className="text-[12px] font-semibold">
                    Scan at the entrance
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
        {isQr1 ? (
          <div className=" w-full h-fit flex flex-col  border border-[#FAFAF9] rounded-[12px] p-5">
            <div className="flex justify-between mb-6">
              <div className="font-semibold text-[16x]">Staff admission</div>
              <div className="text-[14x]">Await check-in</div>
            </div>
            <div className="text-[14x]">Staff PIN</div>
            {validationError && (
              <div className="mt-2 border border-[#383838] rounded-[8px] px-3 h-11 w-full flex items-center">
                {validationError}
              </div>
            )}

            {checkedIn && (
              <div className="mt-2 border border-[#383838] rounded-[8px] px-3 h-11 w-full flex items-center">
                Ticket checked in
              </div>
            )}
            <form onSubmit={handleSubmit} className="gap-3 flex mt-4 flex-2">
              <input
                type="password"
                name="password"
                className="w-full pl-3 h-12 border border-[#525252] rounded-[6px]"
              />
              <button
                type="submit"
                className=" h-12 w-full bg-[#E5E5E5] text-white dark:text-black rounded-[6px]"
              >
                Check in ticket
              </button>
            </form>
            <div className=" text-[#A1A1A1] text-[12px]">
              Checking in admits everyone on this ticket.
            </div>
          </div>
        ) : (
          <div>
            <div>
              <div className="text-[14px] font-semibold mt-4">
                Save your ticket before you leave.
              </div>
              <div className="text-[14px] text-[#A1A1A1] mt-1 ">
                Download it or take a screenshot with the QR code visible.
              </div>
              <div className="flex gap-2 mt-4">
                <button
                  type="button"
                  id="download"
                  onClick={download}
                  className="flex h-12 w-62 rounded-[7px] items-center justify-center bg-black dark:bg-white text-white dark:text-black "
                >
                  <ArrowDown className="w-5" />
                  {downloading ? "Downloading..." : "Download ticket"}{" "}
                </button>
                <button
                  type="button"
                  id="aadcds"
                  onClick={share}
                  className="w-24 h-12 rounded-[7px] items-center justify-center border border-[border-input] "
                >
                  Share
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
