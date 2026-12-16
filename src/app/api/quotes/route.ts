import { NextResponse } from "next/server";
import type { QuoteRequest } from "@/types/quote";

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<QuoteRequest>;

  if (!body.customerName || !body.phone) {
    return NextResponse.json(
      { error: "customerName and phone are required" },
      { status: 400 },
    );
  }

  // TODO: Persist quote request or send notification email/webhook.
  return NextResponse.json(
    {
      received: true,
      quoteId: `Q-${Date.now()}`,
    },
    { status: 201 },
  );
}
