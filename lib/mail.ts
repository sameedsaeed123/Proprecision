import path from 'node:path'
import nodemailer from 'nodemailer'
import type { Attachment } from 'nodemailer/lib/mailer'
import { contact } from './site'

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

type Section = { title: string; rows: [string, string][] }

export function emailHtml({ eyebrow, title, intro, sections, note, replyTo }: { eyebrow: string; title: string; intro: string; sections: Section[]; note?: string; replyTo: string }) {
  const font = "font-family:'Helvetica Neue',Helvetica,Arial,sans-serif"
  const rows = (s: Section) => s.rows.filter(([, v]) => v.trim()).map(([k, v], i) => `
              <tr>
                <td style="${font};padding:12px 16px;width:38%;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#6b7180;vertical-align:top;${i ? 'border-top:1px solid #eee6d3;' : ''}">${esc(k)}</td>
                <td style="${font};padding:12px 16px;font-size:15px;color:#0a0f1c;font-weight:600;vertical-align:top;word-break:break-word;${i ? 'border-top:1px solid #eee6d3;' : ''}">${esc(v)}</td>
              </tr>`).join('')
  const blocks = sections.map(s => `
          <tr><td style="padding:28px 40px 0">
            <p style="${font};margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#8a6d2a">${esc(s.title)}</p>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;background:#faf7f0;border:1px solid #eee6d3;border-radius:12px">${rows(s)}
            </table>
          </td></tr>`).join('')
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:#f2ece0">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2ece0">
    <tr><td align="center" style="padding:32px 12px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border-radius:18px;overflow:hidden">
        <tr><td style="background:#0a0f1c;padding:32px 40px 28px">
          <img src="cid:logo" width="180" alt="Slingshot Consultancy" style="display:block;width:180px;height:auto;border:0">
        </td></tr>
        <tr><td style="height:4px;background:#c8a44e;line-height:4px;font-size:0">&nbsp;</td></tr>
        <tr><td style="padding:36px 40px 0">
          <p style="${font};margin:0;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#8a6d2a">${esc(eyebrow)}</p>
          <h1 style="font-family:Georgia,'Times New Roman',serif;margin:10px 0 0;font-size:32px;line-height:1.1;font-weight:400;color:#0a0f1c">${esc(title)}</h1>
          <p style="${font};margin:14px 0 0;font-size:15px;line-height:1.6;color:#4b5263">${esc(intro)}</p>
        </td></tr>${blocks}${note ? `
          <tr><td style="padding:28px 40px 0">
            <p style="${font};margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#8a6d2a">Message</p>
            <div style="${font};padding:18px 20px;background:#faf7f0;border-left:3px solid #c8a44e;border-radius:4px;font-size:15px;line-height:1.65;color:#0a0f1c;white-space:pre-wrap">${esc(note)}</div>
          </td></tr>` : ''}
        <tr><td style="padding:32px 40px 40px">
          <a href="mailto:${esc(replyTo)}" style="${font};display:inline-block;padding:14px 26px;background:#c8a44e;color:#0a0f1c;font-size:15px;font-weight:700;text-decoration:none;border-radius:10px">Reply to ${esc(replyTo)}</a>
        </td></tr>
        <tr><td style="background:#0a0f1c;padding:24px 40px">
          <p style="${font};margin:0;font-size:12px;line-height:1.7;color:#a9adb8">Sent from the Slingshot Consultancy website<br>${esc(contact.address)}<br><a href="tel:${contact.tel}" style="color:#c8a44e;text-decoration:none">${esc(contact.phone)}</a></p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

export const emailText = (title: string, sections: Section[], note?: string) =>
  [title, ...sections.map(s => `\n${s.title.toUpperCase()}\n${s.rows.filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v}`).join('\n')}`), note ? `\nMESSAGE\n${note}` : ''].join('\n')

export async function sendMail({ subject, html, text, replyTo, attachments = [] }: { subject: string; html: string; text: string; replyTo: string; attachments?: Attachment[] }) {
  const { SMTP_HOST, SMTP_PORT = '465', SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO = 'hr@slingshot.ae' } = process.env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) throw new Error('SMTP is not configured')
  const transport = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: SMTP_PORT === '465', auth: { user: SMTP_USER, pass: SMTP_PASS } })
  await transport.sendMail({
    from: `Slingshot Website <${MAIL_FROM || SMTP_USER}>`,
    to: MAIL_TO,
    replyTo,
    subject,
    html,
    text,
    attachments: [{ filename: 'logo.png', path: path.join(process.cwd(), 'public', 'logo-white.png'), cid: 'logo' }, ...attachments],
  })
}
