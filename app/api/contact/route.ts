import { emailHtml, emailText, sendMail } from '@/lib/mail'

export const runtime = 'nodejs'

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  if (!body || typeof body !== 'object') return Response.json({ error: 'The form could not be read. Please try again.' }, { status: 400 })
  if (body.website) return Response.json({ ok: true })
  const f = Object.fromEntries(['name', 'email', 'phone', 'service', 'message'].map(k => [k, String(body[k] ?? '').trim()]))
  if (f.name.length < 2 || !/^\S+@\S+\.\S+$/.test(f.email) || (f.phone && !/^[+\d][\d\s()-]{6,}$/.test(f.phone)) || !f.service || f.message.length < 10 || f.message.length > 4000)
    return Response.json({ error: 'Some details are missing or invalid. Check the form and try again.' }, { status: 422 })

  const sections = [{ title: 'Contact', rows: [['Full name', f.name], ['Email', f.email], ['Phone', f.phone], ['Service', f.service]] as [string, string][] }]
  try {
    await sendMail({
      subject: `Enquiry: ${f.service} | ${f.name}`,
      replyTo: f.email,
      html: emailHtml({ eyebrow: 'New website enquiry', title: f.service, intro: `${f.name} sent an enquiry through the website contact form.`, sections, note: f.message, replyTo: f.email }),
      text: emailText(f.service, sections, f.message),
    })
  } catch (e) {
    console.error('contact mail failed', e)
    return Response.json({ error: 'We could not send your message right now. Please try again in a few minutes.' }, { status: 502 })
  }
  return Response.json({ ok: true })
}
