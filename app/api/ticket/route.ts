import { put } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  let booking: Record<string, unknown> & {
    ticketId?: string;
  };

  try {
    booking = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const ticketId =
    typeof booking.ticketId === "string" ? booking.ticketId.trim() : "";

  if (!ticketId) {
    return NextResponse.json(
      { error: "ticketId is required" },
      { status: 400 },
    );
  }

  if (!Array.isArray(booking.seat) || booking.seat.length === 0) {
    return NextResponse.json(
      { error: "At least one seat is required" },
      { status: 400 },
    );
  }

  try {
    const blob = await put(
      `tickets/${encodeURIComponent(ticketId)}.json`,
      JSON.stringify({
        ...booking,
        status: "confirmed",
        createdAt: new Date().toISOString(),
      }),
      {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: false,
        contentType: "application/json",
      },
    );

    return NextResponse.json(
      {
        ticketId,
        url: blob.url,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Failed to save ticket Blob:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Could not save the ticket",
      },
      { status: 500 },
    );
  }
}
