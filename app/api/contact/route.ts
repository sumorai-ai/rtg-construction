// Contact form — pre-wired to Resend
export const dynamic = 'force-dynamic'

import { Resend } from 'resend'
import { NextRequest, NextResponse } from 'next/server'

let _resend: Resend | null = null
function getResend(): Resend {
  if (!_resend) {
    _resend = new Resend(process.env.RESEND_API_KEY)
  }
  return _resend
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  await getResend().emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: process.env.RESEND_TO_EMAIL!,
    subject: `New inquiry from ${body.name}`,
    text: body.message
  })
  return NextResponse.json({ success: true })
}
