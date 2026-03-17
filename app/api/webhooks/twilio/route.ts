// Twilio webhook receiver — RTG Construction
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  const body = await req.text()
  const params = new URLSearchParams(body)

  return new NextResponse(
    `<?xml version="1.0" encoding="UTF-8"?>
    <Response>
      <Say>Thank you for calling RTG Construction.</Say>
    </Response>`,
    { headers: { "Content-Type": "text/xml" } }
  )
}
