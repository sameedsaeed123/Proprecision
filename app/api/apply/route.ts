import { emailHtml, emailText, sendMail } from '@/lib/mail'
import { applicationFields, cvMaxBytes, cvTypes, validateApplication, type Application } from '@/lib/recruitment'

export const runtime = 'nodejs'

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null)
  if (!form) return Response.json({ error: 'The form could not be read. Please try again.' }, { status: 400 })
  if (form.get('website')) return Response.json({ ok: true })

  const cv = form.get('cv')
  const file = cv instanceof File && cv.size > 0 ? cv : null
  const a = Object.fromEntries(applicationFields.map(k => [k, String(form.get(k) ?? '').trim()])) as Application
  a.cv = file?.name ?? ''
  const errors = validateApplication(a)
  if (file && !cvTypes.some(t => file.name.toLowerCase().endsWith(t))) errors.cv = 'Attach your CV as a PDF or Word file (.pdf, .doc or .docx).'
  if (file && file.size > cvMaxBytes) errors.cv = 'Your CV is larger than 4 MB. Save a smaller copy and attach it again.'
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 })

  const sections = [
    { title: 'Candidate', rows: [['Full name', a.name], ['Email', a.email], ['Phone', a.phone], ['Nationality', a.nationality], ['Valid passport', a.passport]] as [string, string][] },
    { title: 'Current location', rows: [['Country', a.country], ['State / Emirate', a.state], ['City', a.city], ['Zip / Postal code', a.zip]] as [string, string][] },
    { title: 'Job preferences', rows: [['Position', a.position], ['Industry', a.industry], ['Work model', a.workModel], ['Job location', a.jobType], ['Experience', a.experience], ['Available to start', a.availability], ['Expected salary', a.salary], ['CV', a.cv]] as [string, string][] },
  ]
  const title = `${a.position} · ${a.name}`
  try {
    await sendMail({
      subject: `Job application: ${a.position} | ${a.name}`,
      replyTo: a.email,
      html: emailHtml({ eyebrow: 'New job application', title, intro: `${a.name} applied for ${a.position} through the website. The CV is attached to this email.`, sections, note: a.message, replyTo: a.email }),
      text: emailText(title, sections, a.message),
      attachments: [{ filename: file!.name, content: Buffer.from(await file!.arrayBuffer()), contentType: file!.type || undefined }],
    })
  } catch (e) {
    console.error('apply mail failed', e)
    return Response.json({ error: 'We could not send your application right now. Please try again in a few minutes.' }, { status: 502 })
  }
  return Response.json({ ok: true })
}
