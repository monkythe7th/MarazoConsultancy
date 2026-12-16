import { NextResponse } from "next/server";
import type { TlbBookingRequest } from "@/types/rental";

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<TlbBookingRequest>;

  if (!body.startDate || !body.siteAddress) {
    return NextResponse.json(
      { error: "startDate and siteAddress are required" },
      { status: 400 },
    );
  }

  // TODO: Check calendar/schedule store and create tentative booking.
  return NextResponse.json(
    {
      available: true,
      bookingReference: `TLB-${Date.now()}`,
    },
    { status: 201 },
  );
}
