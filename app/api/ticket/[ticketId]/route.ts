import { get } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ ticketId: string }> },
) {
  const { ticketId } = await context.params;
  let safeTicketId = "";

  try {
    safeTicketId = decodeURIComponent(ticketId).trim();
  } catch {
    return NextResponse.json({ error: "Invalid ticket ID" }, { status: 400 });
  }

  if (!safeTicketId) {
    return NextResponse.json(
      { error: "ticketId is required" },
      { status: 400 },
    );
  }

  try {
    const result = await get(
      `tickets/${encodeURIComponent(safeTicketId)}.json`,
      { access: "private", useCache: false },
    );

    if (!result) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
    }

    const booking = await new Response(result.stream).json();
    return NextResponse.json(booking);
  } catch (error) {
    console.error("Failed to load ticket Blob:", error);
    return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
  }
}
