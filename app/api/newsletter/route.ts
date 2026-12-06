import { emailHtml, emailText, sendMail } from '@/lib/mail'

export const runtime = 'nodejs'

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const email = String(body?.email ?? '').trim()
  if (body?.website) return Response.json({ ok: true })
  if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 200) return Response.json({ error: 'Enter a valid email address.' }, { status: 422 })

  const sections = [{ title: 'Subscriber', rows: [['Email', email]] as [string, string][] }]
  try {
    await sendMail({
      subject: `Newsletter sign-up | ${email}`,
      replyTo: email,
      html: emailHtml({ eyebrow: 'New newsletter sign-up', title: email, intro: 'Someone subscribed to the Slingshot newsletter from the website footer.', sections }),
      text: emailText(`Newsletter sign-up: ${email}`, sections),
    })
  } catch (e) {
    console.error('newsletter mail failed', e)
    return Response.json({ error: 'We could not subscribe you right now. Please try again later.' }, { status: 502 })
  }
  return Response.json({ ok: true })
}
