interface DigestProject {
  fullName: string
  description: string | null
  language: string | null
  stars: number
  statsScore: number
  aiSummary: string | null
}

function buildDigestHtml(projects: DigestProject[]): string {
  const rows = projects
    .map(
      (p) => `
    <tr>
      <td style="padding:12px 0;border-bottom:1px solid #1f1f1f;">
        <div style="font-weight:600;color:#ededed;font-size:14px;">${p.fullName}</div>
        <div style="color:#8a8a8a;font-size:12px;margin-top:4px;">
          ${p.language ?? ''} · ${p.stars.toLocaleString()} stars · Score ${p.statsScore}
        </div>
        <div style="color:#c0c0c0;font-size:13px;margin-top:6px;line-height:1.5;">
          ${p.aiSummary ?? p.description ?? ''}
        </div>
      </td>
    </tr>`,
    )
    .join('')

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"/></head>
<body style="margin:0;padding:0;background:#000;font-family:ui-sans-serif,system-ui,sans-serif;">
  <div style="max-width:600px;margin:0 auto;padding:40px 24px;">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:32px;">
      <span style="font-size:20px;font-weight:700;color:#ededed;letter-spacing:-0.02em;">Pulse</span>
      <span style="color:#5a5a5a;font-size:13px;">Weekly Open-Source Digest</span>
    </div>
    <h1 style="font-size:22px;font-weight:600;color:#ededed;margin:0 0 8px;letter-spacing:-0.02em;">
      Top repos this week
    </h1>
    <p style="color:#8a8a8a;font-size:13px;margin:0 0 28px;">
      ${projects.length} repositories worth your time.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0">${rows}</table>
    <div style="margin-top:32px;padding-top:24px;border-top:1px solid #1f1f1f;color:#5a5a5a;font-size:11px;">
      pulse · open-source watch · <a href="{{unsubscribe}}" style="color:#5a5a5a;">unsubscribe</a>
    </div>
  </div>
</body>
</html>`
}

export async function sendWeeklyDigest(toEmail: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL ?? 'digest@pulse.dev'
  if (!apiKey) return false

  const { prisma } = await import('./db')

  const projects = await prisma.project.findMany({
    orderBy: { statsScore: 'desc' },
    take: 12,
  })

  if (!projects.length) return false

  const html = buildDigestHtml(projects)

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: toEmail,
        subject: `Pulse — Your weekly open-source digest (${projects.length} repos)`,
        html,
      }),
    })
    return res.ok
  } catch {
    return false
  }
}
