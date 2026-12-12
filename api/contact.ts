type Request = { method?: string; body?: unknown };
type Response = {
  status(code: number): Response;
  json(payload: Record<string, string>): void;
};

const recipient = 'aryankap.hatbox791@simplelogin.fr';

function sendJson(res: Response, status: number, payload: Record<string, string>) {
  return res.status(status).json(payload);
}

export default async function handler(req: Request, res: Response) {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed.' });

  let value = req.body;
  if (typeof value === 'string') {
    try {
      value = JSON.parse(value);
    } catch {
      return sendJson(res, 400, { error: 'Please check the form and try again.' });
    }
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return sendJson(res, 400, { error: 'Please check the form and try again.' });
  }

  const body = value as Record<string, unknown>;
  const field = (name: string) => typeof body[name] === 'string' ? (body[name] as string).trim() : '';
  const name = field('name');
  const company = field('company');
  const email = field('email');
  const message = field('message');
  const website = field('website');

  // Quietly accept bot submissions without sending them.
  if (website) return sendJson(res, 200, { message: 'Thanks, your message is on its way.' });

  if (
    !name || name.length > 120 ||
    !company || company.length > 160 ||
    !message || message.length > 5000 ||
    !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) || email.length > 254
  ) {
    return sendJson(res, 400, { error: 'Please complete each field with a valid email address.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return sendJson(res, 503, { error: 'The contact form is not configured yet. Please try again later.' });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: email,
        subject: 'New message from your portfolio',
        text: [message, '', `Name: ${name}`, `Company / designation: ${company}`, `Email: ${email}`].join('\\n'),
      }),
    });

    if (!response.ok) {
      return sendJson(res, 502, { error: 'Your message could not be sent right now. Please try again later.' });
    }
    return sendJson(res, 200, { message: 'Thanks, your message is on its way.' });
  } catch {
    return sendJson(res, 502, { error: 'Your message could not be sent right now. Please try again later.' });
  }
}
