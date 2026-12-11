import { get, put } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";

function getBlobPath(movieId: string, date: string, time: string) {
  const safe = (value: string) => encodeURIComponent(value);
  return `taken-seats/${safe(movieId)}-${safe(date)}-${safe(time)}.json`;
}

async function readTakenSeats(pathname: string): Promise<string[]> {
  try {
    const result = await get(pathname, {
      access: "private",
      useCache: false,
    });

    if (!result) return [];

    const data = await new Response(result.stream).json();
    return Array.isArray(data.takenSeats) ? data.takenSeats : [];
  } catch {
    return [];
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const movieId = searchParams.get("movieId")?.trim();
  const date = searchParams.get("date")?.trim();
  const time = searchParams.get("time")?.trim();

  if (!movieId || !date || !time) {
    return NextResponse.json(
      { error: "movieId, date, and time are required" },
      { status: 400 },
    );
  }

  const pathname = getBlobPath(movieId, date, time);
  const takenSeats = await readTakenSeats(pathname);

  return NextResponse.json({ takenSeats });
}

export async function POST(request: NextRequest) {
  let body: {
    movieId?: string | number;
    date?: string | number;
    time?: string | number;
    seats?: string[];
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const movieId = String(body.movieId ?? "").trim();
  const date = String(body.date ?? "").trim();
  const time = String(body.time ?? "").trim();

  if (!movieId || !date || !time) {
    return NextResponse.json(
      { error: "movieId, date, and time are required" },
      { status: 400 },
    );
  }

  if (!Array.isArray(body.seats) || body.seats.length === 0) {
    return NextResponse.json(
      { error: "At least one seat is required" },
      { status: 400 },
    );
  }

  const seats = [
    ...new Set(body.seats.map((seat) => seat.trim()).filter(Boolean)),
  ];

  const pathname = getBlobPath(movieId, date, time);
  const currentTakenSeats = await readTakenSeats(pathname);
  const conflicts = seats.filter((seat) => currentTakenSeats.includes(seat));

  if (conflicts.length > 0) {
    return NextResponse.json(
      {
        error: "Some seats are already taken",
        takenSeats: currentTakenSeats,
        conflicts,
      },
      { status: 409 },
    );
  }

  const takenSeats = [...currentTakenSeats, ...seats];

  await put(
    pathname,
    JSON.stringify({
      movieId,
      date,
      time,
      takenSeats,
      updatedAt: new Date().toISOString(),
    }),
    {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    },
  );

  return NextResponse.json({ takenSeats }, { status: 201 });
}
