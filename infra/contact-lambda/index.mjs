// AWS Lambda (Node.js 22) for the Luminary contact form.
// Receives the form as JSON, checks it, and emails it with Amazon SES.
//
// Environment variables (set in the Lambda console):
//   TO_EMAIL         where enquiries go            e.g. Brittany@luminarymarketingagency.com
//   FROM_EMAIL       a verified SES sender         e.g. info@luminarymarketingagency.com
//   ALLOWED_ORIGINS  comma-separated site origins  e.g. https://www.luminarymarketingagency.com,https://luminarymarketingagency.com

const MIN_FILL_MS = 3000; // humans need more than 3 seconds to fill the form

const clean = (v, max) =>
  String(v ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max);

const oneLine = (v) => v.replace(/[\r\n]+/g, ' ');

const reply = (status, body, origin) => ({
  statusCode: status,
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
    ...(origin
      ? {
          'Access-Control-Allow-Origin': origin,
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
          Vary: 'Origin',
        }
      : {}),
  },
  body: JSON.stringify(body),
});

export const handler = async (event) => {
  const allowed = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const reqOrigin = event.headers?.origin || event.headers?.Origin || '';
  const origin = allowed.includes(reqOrigin) ? reqOrigin : '';
  const method = event.requestContext?.http?.method || event.httpMethod || 'POST';

  if (method === 'OPTIONS') return reply(204, {}, origin);
  if (method !== 'POST') return reply(405, { ok: false, error: 'Method not allowed.' }, origin);
  // Only our own website may post here.
  if (!origin) return reply(403, { ok: false, error: 'Not allowed.' }, '');

  let data;
  try {
    const raw = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString('utf8') : event.body || '';
    if (raw.length > 20000) return reply(413, { ok: false, error: 'Message is too long.' }, origin);
    data = JSON.parse(raw);
  } catch {
    return reply(400, { ok: false, error: 'Invalid request.' }, origin);
  }

  const name = clean(data.name, 100);
  const email = clean(data.email, 200);
  const phone = clean(data.phone, 40);
  const type = clean(data.type, 60);
  const message = clean(data.message, 5000);

  // Bot traps. Bots get a normal "ok" reply so they do not learn what failed.
  const filledTrap = clean(data.company_url, 200) !== ''; // hidden field, humans leave it empty
  const tooFast = Number(data.elapsed) < MIN_FILL_MS;
  const linkCount = (message.match(/https?:\/\//gi) || []).length;
  if (filledTrap || tooFast || linkCount > 3) {
    console.log('Dropped as likely bot:', JSON.stringify({ filledTrap, tooFast, linkCount }));
    return reply(200, { ok: true }, origin);
  }

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return reply(400, { ok: false, error: 'Please check your name, email and message.' }, origin);
  }

  const to = process.env.TO_EMAIL;
  const from = process.env.FROM_EMAIL;
  if (!to || !from) {
    console.error('TO_EMAIL or FROM_EMAIL is not set.');
    return reply(500, { ok: false, error: 'The form is not set up yet.' }, origin);
  }

  const text = [
    'New enquiry from the Luminary website',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || '-'}`,
    `Practice type: ${type || '-'}`,
    '',
    'Message:',
    message,
    '',
    '---',
    `Sent: ${new Date().toISOString()}`,
    `Page: ${reqOrigin}`,
  ].join('\n');

  try {
    // Loaded only when sending, so validation can be tested without the AWS SDK.
    const { SESv2Client, SendEmailCommand } = await import('@aws-sdk/client-sesv2');
    await new SESv2Client({ region: 'us-east-1' }).send(
      new SendEmailCommand({
        FromEmailAddress: `Luminary Website <${from}>`,
        Destination: { ToAddresses: [to] },
        ReplyToAddresses: [email], // Brittany can reply straight to the visitor
        Content: {
          Simple: {
            Subject: { Data: oneLine(`New website enquiry from ${name}`).slice(0, 150), Charset: 'UTF-8' },
            Body: { Text: { Data: text, Charset: 'UTF-8' } },
          },
        },
      }),
    );
  } catch (err) {
    console.error('SES send failed:', err?.name, err?.message);
    return reply(502, { ok: false, error: 'We could not send your message. Please call or email us.' }, origin);
  }

  return reply(200, { ok: true }, origin);
};
